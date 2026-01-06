import { useEffect, useState } from "react";
import { addEmployee, updateEmployee } from "../../services/employeeService";
import "./EmployeeForm.css";

const STATES = [
  "California",
  "Texas",
  "Florida",
  "New York",
  "Washington"
];

export default function EmployeeForm({ editData, reload }) {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    state: "",
    active: true,
    profile_image: ""
  });

  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editData) {
      setForm(editData);
      setPreview(editData.profile_image);
    }
  }, [editData]);

  // Validation
  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Full Name is required";
    if (!form.gender) err.gender = "Gender is required";
    if (!form.dob) err.dob = "Date of Birth is required";
    if (!form.state) err.state = "State is required";
    if (!form.profile_image) err.profile_image = "Profile image is required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreview(url);
    setForm({ ...form, profile_image: url });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    editData
      ? await updateEmployee(form.id, form)
      : await addEmployee(form);

    reload();
    resetForm();
  };

  const resetForm = () => {
    setForm({
      name: "",
      gender: "",
      dob: "",
      state: "",
      active: true,
      profile_image: ""
    });
    setPreview("");
    setErrors({});
  };

  return (
    <div className="employee-form-container">
         <form className="employee-form" onSubmit={handleSubmit}>
      <h3>{editData ? "Edit Employee" : "Add Employee"}</h3>

      {/* Full Name */}
      <div className="form-group">
        <label>Full Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      {/* Gender */}
      <div className="form-group">
        <label>Gender</label>
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="">Select</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        {errors.gender && <span className="error">{errors.gender}</span>}
      </div>


      <div className="form-group">
        <label>Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={form.dob}
          onChange={handleChange}
        />
        {errors.dob && <span className="error">{errors.dob}</span>}
      </div>

      <div className="form-group">
        <label>State</label>
        <select
          name="state"
          value={form.state}
          onChange={handleChange}
        >
          <option value="">Select State</option>
          {STATES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.state && <span className="error">{errors.state}</span>}
      </div>

      <div className="form-group">
        <label>Profile Image</label>
        <input type="file" accept="image/*" onChange={handleImage} />
        {errors.profile_image && (
          <span className="error">{errors.profile_image}</span>
        )}
        {preview && <img src={preview} alt="Preview" className="preview" />}
      </div>

      <div className="form-group checkbox">
        <label>
          <input
            type="checkbox"
            name="active"
            checked={form.active}
            onChange={handleChange}
          />
          Active
        </label>
      </div>

      <div className="form-actions">
        <button type="submit">
          {editData ? "Update" : "Add"} Employee
        </button>
        <button type="button" className="secondary" onClick={resetForm}>
          Reset
        </button>
      </div>
    </form>
    </div>
   
  );
}
