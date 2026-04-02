// CreateSurvey.jsx - Form to submit a new survey or edit an existing one
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { createSurvey, getSurvey, updateSurvey } from "../api/surveyApi";

const STATES = ["VA","MD","DC","CA","NY","TX","FL","IL","PA","OH",
                "GA","NC","MI","NJ","WA","AZ","MA","TN","IN","MO"];

const empty = {
  first_name:"", last_name:"", street_address:"", city:"",
  state:"VA", zip_code:"", telephone:"", email:"",
  date_of_survey: new Date().toISOString().split("T")[0],
  campus_liked:"", interested_through:"friends", recommendation:"Likely",
  additional_comments:""
};

export default function CreateSurvey() {
  const [form, setForm]   = useState(empty);
  const [liked, setLiked] = useState([]);
  const [msg,  setMsg]    = useState("");
  const [params]          = useSearchParams();
  const navigate          = useNavigate();
  const editId            = params.get("edit");

  useEffect(() => {
    if (editId) {
      getSurvey(editId).then(s => {
        setForm(s);
        setLiked(s.campus_liked ? s.campus_liked.split(",") : []);
      });
    }
  }, [editId]);

  const toggle = v =>
    setLiked(prev => prev.includes(v) ? prev.filter(x=>x!==v) : [...prev,v]);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    const payload = { ...form, campus_liked: liked.join(",") };
    if (editId) {
      await updateSurvey(editId, payload);
      setMsg("✅ Survey updated!");
    } else {
      await createSurvey(payload);
      setMsg("✅ Survey submitted!");
      setForm(empty); setLiked([]);
    }
    setTimeout(() => navigate("/view"), 1200);
  };

  const f = (label, name, type="text") => (
    <div style={fld}>
      <label style={lbl}>{label} *</label>
      <input name={name} type={type} value={form[name]} onChange={handle}
             required style={inp} />
    </div>
  );

  return (
    <div style={{ maxWidth:700 }}>
      <h2>{editId ? "Edit Survey" : "Campus Visit Survey"}</h2>
      {msg && <p style={{ color:"green", fontWeight:"bold" }}>{msg}</p>}
      <form onSubmit={submit}>
        <div style={row}>{f("First Name","first_name")} {f("Last Name","last_name")}</div>
        {f("Street Address","street_address")}
        <div style={row}>
          {f("City","city")}
          <div style={fld}>
            <label style={lbl}>State *</label>
            <select name="state" value={form.state} onChange={handle} style={inp}>
              {STATES.map(s=><option key={s}>{s}</option>)}
            </select>
          </div>
          {f("Zip","zip_code")}
        </div>
        <div style={row}>{f("Telephone","telephone","tel")} {f("Email","email","email")}</div>
        {f("Date of Survey","date_of_survey","date")}

        <fieldset style={{ marginTop:"1rem", border:"1px solid #ccc", padding:"1rem" }}>
          <legend>What did you like most about the campus?</legend>
          {["students","location","campus","atmosphere","dorm rooms","sports"].map(v=>(
            <label key={v} style={{ marginRight:"1rem" }}>
              <input type="checkbox" checked={liked.includes(v)} onChange={()=>toggle(v)} /> {v}
            </label>
          ))}
        </fieldset>

        <div style={fld}>
          <label style={lbl}>How did you become interested in the university? *</label>
          <select name="interested_through" value={form.interested_through}
                  onChange={handle} style={inp}>
            {["friends","television","internet","other"].map(v=><option key={v}>{v}</option>)}
          </select>
        </div>

        <div style={fld}>
          <label style={lbl}>Likelihood of recommending this school? *</label>
          {["Very Likely","Likely","Unlikely"].map(v=>(
            <label key={v} style={{ marginRight:"1rem" }}>
              <input type="radio" name="recommendation" value={v}
                     checked={form.recommendation===v} onChange={handle} required /> {v}
            </label>
          ))}
        </div>

        <div style={fld}>
          <label style={lbl}>Additional Comments</label>
          <textarea name="additional_comments" value={form.additional_comments}
                    onChange={handle} rows={3} style={{...inp, resize:"vertical"}} />
        </div>

        <button type="submit" style={btn}>
          {editId ? "Update Survey" : "Submit Survey"}
        </button>
      </form>
    </div>
  );
}

const row = { display:"flex", gap:"1rem" };
const fld = { display:"flex", flexDirection:"column", flex:1, marginBottom:"0.75rem" };
const lbl = { fontWeight:"600", marginBottom:"0.25rem", fontSize:"0.9rem" };
const inp = { padding:"0.45rem", border:"1px solid #aaa", borderRadius:4, fontSize:"1rem" };
const btn = { marginTop:"1rem", padding:"0.6rem 2rem", background:"#003366",
              color:"#fff", border:"none", borderRadius:4, cursor:"pointer", fontSize:"1rem" };