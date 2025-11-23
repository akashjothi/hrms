import { useEffect, useState } from "react";
import api from "../services/api";

export default function TeamForm({ refresh, editing }) {
  const [form, setForm] = useState({ name: "", description: "" });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const submit = async (e) => {
    e.preventDefault();
    if (editing) {
      await api.put(`/teams/${editing.id}`, form);
    } else {
      await api.post("/teams", form);
    }
    refresh();
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Team name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
      <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})}></textarea>
      <button type="submit">{editing ? "Update" : "Add"} Team</button>
    </form>
  );
}
