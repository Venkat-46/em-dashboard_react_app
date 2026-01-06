import { useEffect, useState } from "react";
import "./Filters.css";

export default function Filters({ data, setFiltered }) {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    let result = data;

    // Search by name
    if (search) {
      result = result.filter(e =>
        e.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by gender
    if (gender) {
      result = result.filter(e => e.gender === gender);
    }

    // Filter by active/inactive
    if (status) {
      result = result.filter(
        e => e.active === (status === "active")
      );
    }

    setFiltered(result);
  }, [search, gender, status, data, setFiltered]);

  return (
    <div className="flex">
      <input
        placeholder="Search Name"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select
        value={gender}
        onChange={e => setGender(e.target.value)}
      >
        <option value="">All Genders</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <select
        value={status}
        onChange={e => setStatus(e.target.value)}
      >
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  );
}
