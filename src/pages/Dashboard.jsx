import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h1>HRMS Dashboard</h1>
      <Link to="/employees">Employees</Link><br/>
      <Link to="/teams">Teams</Link><br/>
      <button onClick={() => { localStorage.removeItem("token"); window.location.href="/login"; }}>Logout</button>
    </div>
  );
}
