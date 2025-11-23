import { useEffect, useState } from "react";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data);
  };

  useEffect(() => { load(); }, []);

  const deleteEmp = async (id) => {
    await api.delete(`/employees/${id}`);
    load();
  };

  return (
    <div>
      <h2>Employees</h2>
      <EmployeeForm refresh={load} editing={editing} />
      <ul>
        {employees.map(emp => (
          <li key={emp.id}>
            {emp.first_name} {emp.last_name} ({emp.email})
            <button onClick={() => setEditing(emp)}>Edit</button>
            <button onClick={() => deleteEmp(emp.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
