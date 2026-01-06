import { deleteEmployee, updateEmployee } from "../../services/employeeService";
import "./EmployeeTable.css";

export default function EmployeeTable({ employees, onEdit, reload }) {
  const toggleStatus = async (emp) => {
    await updateEmployee(emp.id, {
      ...emp,
      active: !emp.active
    });
    reload();
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this employee?");
    if (confirm) {
      await deleteEmployee(id);
      reload();
    }
  };

  if (!employees.length) {
    return <p className="empty-state">No employees found.</p>;
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Profile</th>
            <th>Full Name</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>State</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>

              <td>
                <img
                  src={emp.profile_image}
                  alt="profile"
                  className="avatar"
                />
              </td>

              <td>{emp.name}</td>
              <td>{emp.gender}</td>
              <td>{emp.dob}</td>
              <td>{emp.state}</td>

              <td>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={emp.active}
                    onChange={() => toggleStatus(emp)}
                  />
                  <span className="slider"></span>
                </label>
              </td>

              <td className="actions">
                <button className="edit-btn" onClick={() => onEdit(emp)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>

                <button
                  className="print-btn"
                  onClick={() => window.print()}
                >
                  Print
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
