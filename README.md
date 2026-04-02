# SWE 645 - Homework 3
## Full Stack Student Survey Application

**Student Name:** Chetana Patel  
**Course:** SWE 645 - Software Engineering for the Web  
**Application URL:** http://34.199.182.179:30258  
**Backend API URL:** http://34.199.182.179:30898  
**Swagger UI:** http://34.199.182.179:30898/docs  

---

## Overview

This is a full stack Student Survey application that allows prospective students to fill out and submit a survey form about their campus visit. The application supports full CRUD operations — Create, Read, Update, and Delete surveys.

### Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js (Vite) |
| Backend | FastAPI (Python) |
| Database | MySQL 8.0 |
| ORM | SQLModel / SQLAlchemy |
| Containerization | Docker |
| Orchestration | Kubernetes (k3s) |
| Deployment | Helm Charts |
| Cloud | AWS EC2 |
| Image Registry | Docker Hub |

---

## Architecture

<img width="1331" height="931" alt="image" src="https://github.com/user-attachments/assets/18f22286-2422-4600-93a2-1e065d05f6f3" />

## Project Structure

```
swe645-hw3/
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main app with router and navbar
│   │   ├── main.jsx              # React entry point
│   │   ├── api/
│   │   │   └── surveyApi.js      # API calls to backend
│   │   └── pages/
│   │       ├── CreateSurvey.jsx  # Survey form (create + edit)
│   │       └── ViewSurveys.jsx   # Table of all surveys
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── Dockerfile
├── backend/
│   ├── main.py                   # FastAPI app with CRUD endpoints
│   ├── models.py                 # SQLModel database table definition
│   ├── schemas.py                # Pydantic request/response schemas
│   ├── database.py               # Database engine and session config
│   ├── requirements.txt
│   └── Dockerfile
├── helm/
│   └── swe645/
│       ├── Chart.yaml
│       ├── values.yaml
│       └── templates/
│           ├── configmap.yaml
│           ├── frontend-deployment.yaml
│           ├── frontend-service.yaml
│           ├── backend-deployment.yaml
│           └── backend-service.yaml
└── README.md
```

---

## Features

- Submit a campus visit survey with personal information and feedback
- View all submitted surveys in a table
- Edit any existing survey
- Delete any survey
- RESTful API with Swagger documentation
- Persistent MySQL storage
- Containerized with Docker
- Deployed on Kubernetes with Helm

---

## Survey Form Fields

**Required Fields:**
- First name, Last name
- Street address, City, State, Zip code
- Telephone number, Email
- Date of survey

**Campus Feedback:**
- What they liked most: Students, Location, Campus, Atmosphere, Dorm Rooms, Sports (multi-select)
- How they heard about the university: Friends, Television, Internet, Other
- Likelihood of recommendation: Very Likely, Likely, Unlikely

---

## Docker Hub Images

| Image | URL |
|---|---|
| Frontend | https://hub.docker.com/r/chetsp2613/swe645-frontend |
| Backend | https://hub.docker.com/r/chetsp2613/swe645-backend |

Both images are built for `linux/amd64` platform.

---

## Prerequisites

### Local Development (Mac)
- Node.js v20+
- Python 3.11+
- MySQL 8.0
- Docker Desktop

### Production (AWS EC2)
- Ubuntu 22.04 LTS
- t2.medium (2 vCPU, 4GB RAM)
- Docker
- k3s (Kubernetes)
- Helm 3
- MySQL 8.0

---

## Local Development Setup

### 1. Clone the repository
```bash
git clone https://github.com/chetsp/swe645-hw3.git
cd swe645-hw3
```

### 2. Set up MySQL
```bash
mysql -u root -p
```
```sql
CREATE DATABASE surveysdb;
CREATE USER 'surveyuser'@'%' IDENTIFIED BY 'Survey123';
GRANT ALL PRIVILEGES ON surveysdb.* TO 'surveyuser'@'%';
FLUSH PRIVILEGES;
EXIT;
```

### 3. Run the backend
```bash
cd backend
python3.11 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
DB_HOST=127.0.0.1 DB_USER=surveyuser DB_PASS=Survey123 uvicorn main:app --reload
```
Backend runs at: http://localhost:8000  
Swagger UI at: http://localhost:8000/docs

### 4. Run the frontend
```bash
cd frontend
npm install
VITE_API_URL=http://localhost:8000 npm run dev
```
Frontend runs at: http://localhost:5173

---

## Docker Build & Push

### Backend
```bash
cd backend
docker buildx build \
  --platform linux/amd64 \
  -t chetsp2613/swe645-backend:latest \
  --push .
```

### Frontend
```bash
cd frontend
docker buildx build \
  --platform linux/amd64 \
  -t chetsp2613/swe645-frontend:latest \
  --push .
```

---

## AWS EC2 Setup

### 1. Launch EC2 Instance
- AMI: Ubuntu 22.04 LTS
- Instance type: t2.medium
- Security group inbound rules:

| Port | Purpose |
|---|---|
| 22 | SSH |
| 80 | HTTP |
| 8000 | Backend API |
| 30000-32767 | Kubernetes NodePort |

### 2. Install Dependencies
```bash
# Update system
sudo apt-get update && sudo apt-get upgrade -y

# Install Docker
sudo apt-get install -y docker.io
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER
newgrp docker

# Install k3s
curl -sfL https://get.k3s.io | sh -

# Configure kubectl
mkdir -p ~/.kube
sudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/config
sudo chown $USER:$USER ~/.kube/config
export KUBECONFIG=~/.kube/config

# Install Helm
curl https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash

# Install MySQL
sudo apt-get install -y mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

### 3. Configure MySQL
```bash
# Allow remote connections
sudo nano /etc/mysql/mysql.conf.d/mysqld.cnf
# Change: bind-address = 0.0.0.0
sudo systemctl restart mysql

# Create database and user
sudo mysql
```
```sql
CREATE DATABASE surveysdb;
CREATE USER 'surveyuser'@'%' IDENTIFIED BY 'Survey123';
GRANT ALL PRIVILEGES ON surveysdb.* TO 'surveyuser'@'%';
FLUSH PRIVILEGES;
EXIT;
```

### 4. Clone and Deploy
```bash
git clone https://github.com/chetsp/swe645-hw3.git
cd swe645-hw3
helm install swe645 ~/swe645-hw3/helm/swe645
```

### 5. Verify Deployment
```bash
kubectl get pods
kubectl get services
```

Expected output:
```
NAME                       READY   STATUS    RESTARTS   AGE
backend-xxxx               1/1     Running   0          1m
frontend-xxxx              1/1     Running   0          1m

NAME         TYPE        CLUSTER-IP    PORT(S)
frontend     NodePort    10.43.x.x     80:30258/TCP
backend      NodePort    10.43.x.x     8000:30898/TCP
```

---

## Helm Chart Configuration

The Helm chart is located in `helm/swe645/`. Key configuration in `values.yaml`:

```yaml
externalIP: 34.199.182.179

frontend:
  image: chetsp2613/swe645-frontend:latest
  serviceType: NodePort
  nodePort: 30258

backend:
  image: chetsp2613/swe645-backend:latest
  serviceType: NodePort
  nodePort: 30898

db:
  host: 172.31.42.40
  name: surveysdb
  user: surveyuser
  password: ********
```

### Helm Commands
```bash
# Install
helm install swe645 ~/swe645-hw3/helm/swe645

# Upgrade after changes
helm upgrade swe645 ~/swe645-hw3/helm/swe645

# Uninstall
helm uninstall swe645

# List releases
helm list
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Health check |
| POST | /surveys | Create a new survey |
| GET | /surveys | Get all surveys |
| GET | /surveys/{id} | Get a specific survey |
| PUT | /surveys/{id} | Update a survey |
| DELETE | /surveys/{id} | Delete a survey |

Full API documentation available at: http://34.199.182.179:30898/docs

---

## Tools Used

| Tool | Version | Purpose |
|---|---|---|
| React | 18.2.0 | Frontend framework |
| Vite | 5.1.4 | Frontend build tool |
| FastAPI | Latest | Backend framework |
| SQLModel | Latest | ORM |
| MySQL | 8.0 | Database |
| Docker | 29.2.1 | Containerization |
| k3s | v1.34.6 | Kubernetes distribution |
| Helm | 3.20.1 | Kubernetes package manager |
| AWS EC2 | t2.medium | Cloud hosting |

---

## References

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLModel Documentation](https://sqlmodel.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Helm Documentation](https://helm.sh/docs/)
- [k3s Documentation](https://docs.k3s.io/)
- [Docker Documentation](https://docs.docker.com/)
