const API = "http://localhost:8000/employees";

export const getEmployees = async () => (await fetch(API)).json();

export const addEmployee = async (data) =>
  fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });

export const updateEmployee = async (id, data) =>
  fetch(`${API}/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });

export const deleteEmployee = async (id) =>
  fetch(`${API}/${id}`, { method: "DELETE" });
