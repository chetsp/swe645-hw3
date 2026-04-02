const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getSurveys   = ()         => fetch(`${BASE}/surveys`).then(r => r.json());
export const getSurvey    = (id)       => fetch(`${BASE}/surveys/${id}`).then(r => r.json());
export const createSurvey = (data)     =>
  fetch(`${BASE}/surveys`, { method: "POST",
    headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(r => r.json());
export const updateSurvey = (id, data) =>
  fetch(`${BASE}/surveys/${id}`, { method: "PUT",
    headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(r => r.json());
export const deleteSurvey = (id)       =>
  fetch(`${BASE}/surveys/${id}`, { method: "DELETE" });
