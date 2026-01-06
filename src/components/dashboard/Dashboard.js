import { useEffect, useState } from "react";
import Summary from "./Summary";
import EmployeeTable from "./EmployeeTable";
import EmployeeForm from "./EmployeeForm";
import Filters from "./Filters";
import Header from "../common/Header";
import { getEmployees } from "../../services/employeeService";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [editData, setEditData] = useState(null);

  const loadEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
    setFiltered(data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="dashboard">
      <Header />
      <Summary employees={filtered} />
      <Filters data={employees} setFiltered={setFiltered} />
      <EmployeeTable
        employees={filtered}
        onEdit={setEditData}
        reload={loadEmployees}
      />
      <EmployeeForm editData={editData} reload={loadEmployees} />
    </div>
  );
}
