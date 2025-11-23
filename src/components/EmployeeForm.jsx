import { useEffect, useState } from "react";
import api from "../services/api";

export default function EmployeeForm({ refresh, editing }) {
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "" });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const submit = async (e) => {
    e.preventDefault();
    if (editing) {
      await api.put(`/employees/${editing.id}`, form);
    } else {
      await api.post("/employees", form);
    }
    refresh();
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="First name" value={form.first_name} onChange={e => setForm({...form, first_name: e.target.value})} />
      <input placeholder="Last name" value={form.last_name} onChange={e => setForm({...form, last_name: e.target.value})} />
      <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      <button type="submit">{editing ? "Update" : "Add"} Employee</button>
    </form>
  );
}
