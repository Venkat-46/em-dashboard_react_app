import "./Summary.css";

export default function Summary({ employees }) {
  const active = employees.filter(e => e.active).length;

  return (
    <div className="flex">
      <div className="box total">Total: {employees.length}</div>
      <div className="box active">Active: {active}</div>
      <div className="box inactive">Inactive: {employees.length - active}</div>
    </div>
  );
}
