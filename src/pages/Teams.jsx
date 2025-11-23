import { useEffect, useState } from "react";
import api from "../services/api";
import TeamForm from "../components/TeamForm";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const res = await api.get("/teams");
    setTeams(res.data);
  };

  useEffect(() => { load(); }, []);

  const deleteTeam = async (id) => {
    await api.delete(`/teams/${id}`);
    load();
  };

  return (
    <div>
      <h2>Teams</h2>
      <TeamForm refresh={load} editing={editing} />
      <ul>
        {teams.map(team => (
          <li key={team.id}>
            {team.name}
            <button onClick={() => setEditing(team)}>Edit</button>
            <button onClick={() => deleteTeam(team.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
