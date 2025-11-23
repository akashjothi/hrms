import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function RegisterOrg() {
  const [form, setForm] = useState({ orgName: "", adminName: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/register", form);
    localStorage.setItem("token", res.data.token);
    navigate("/");
  };

  return (
    <div>
      <h2>Create Organisation</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Organisation Name" onChange={e => setForm({...form, orgName: e.target.value})} />
        <input placeholder="Admin Name" onChange={e => setForm({...form, adminName: e.target.value})} />
        <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
        <input placeholder="Password" type="password" onChange={e => setForm({...form, password: e.target.value})} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
