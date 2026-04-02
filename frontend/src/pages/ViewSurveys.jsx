// ViewSurveys.jsx - Displays all submitted surveys with Edit and Delete options
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSurveys, deleteSurvey } from "../api/surveyApi";

export default function ViewSurveys() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => getSurveys().then(d => { setSurveys(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleDelete = async id => {
    if (!window.confirm("Delete this survey?")) return;
    await deleteSurvey(id);
    load();
  };

  if (loading) return <p>Loading…</p>;
  if (!surveys.length) return <p>No surveys yet. <a href="/">Submit one!</a></p>;

  return (
    <div>
      <h2>All Campus Surveys ({surveys.length})</h2>
      <div style={{ overflowX:"auto" }}>
        <table style={tbl}>
          <thead>
            <tr style={{ background:"#003366", color:"#fff" }}>
              {["ID","Name","Email","City/State","Date","Liked","Via","Recommend","Actions"]
                .map(h=><th key={h} style={th}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {surveys.map((s, i) => (
              <tr key={s.id} style={{ background: i%2===0?"#f5f5f5":"#fff" }}>
                <td style={td}>{s.id}</td>
                <td style={td}>{s.first_name} {s.last_name}</td>
                <td style={td}>{s.email}</td>
                <td style={td}>{s.city}, {s.state}</td>
                <td style={td}>{s.date_of_survey}</td>
                <td style={td}>{s.campus_liked}</td>
                <td style={td}>{s.interested_through}</td>
                <td style={td}>{s.recommendation}</td>
                <td style={td}>
                  <button onClick={()=>navigate(`/?edit=${s.id}`)} style={editBtn}>Edit</button>
                  <button onClick={()=>handleDelete(s.id)} style={delBtn}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const tbl    = { width:"100%", borderCollapse:"collapse", fontSize:"0.85rem" };
const th     = { padding:"0.6rem 0.8rem", textAlign:"left", whiteSpace:"nowrap" };
const td     = { padding:"0.5rem 0.8rem", borderBottom:"1px solid #ddd" };
const editBtn= { marginRight:4, padding:"3px 10px", background:"#f0a500",
                 border:"none", borderRadius:3, cursor:"pointer" };
const delBtn = { padding:"3px 10px", background:"#cc0000", color:"#fff",
                border:"none", borderRadius:3, cursor:"pointer" };