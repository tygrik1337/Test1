import { useState } from "react";

export default function AddBookForm({ onAdd }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [phone, setPhone]         = useState("");
  const [errors, setErrors]       = useState({});

  const validate = () => {
    const e = {};
    if (!firstName.trim()) e.firstName = "The first name is required";
    if (!lastName.trim())  e.lastName  = "The last name is required";
    if (!phone.trim())     e.phone     = "The phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onAdd({ firstName: firstName.trim(), lastName: lastName.trim(), phone: phone.trim() });
    setFirstName(""); setLastName(""); setPhone(""); setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <div className="field">
        <input placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} />
        {errors.firstName && <div className="error">{errors.firstName}</div>}
      </div>

      <div className="field">
        <input placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} />
        {errors.lastName && <div className="error">{errors.lastName}</div>}
      </div>

      <div className="field">
        <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
        {errors.phone && <div className="error">{errors.phone}</div>}
      </div>

      <button type="submit" className="btn">Add</button>
    </form>
  );
}
