import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import CreateSurvey from "./pages/CreateSurvey";
import ViewSurveys  from "./pages/ViewSurveys";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={nav}>
        <span style={brand}>🎓 GMU Campus Survey</span>
        <Link to="/" style={link}>Submit Survey</Link>
        <Link to="/view" style={link}>View All Surveys</Link>
      </nav>
      <div style={{ padding: "2rem" }}>
        <Routes>
          <Route path="/"     element={<CreateSurvey />} />
          <Route path="/view" element={<ViewSurveys />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

const nav   = { display:"flex", gap:"1.5rem", alignItems:"center",
                background:"#003366", padding:"1rem 2rem", color:"#fff" };
const brand = { fontWeight:"bold", fontSize:"1.2rem", marginRight:"auto" };
const link  = { color:"#fff", textDecoration:"none", fontWeight:"500" };
