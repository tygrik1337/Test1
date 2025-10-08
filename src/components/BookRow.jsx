import { useState } from "react";

export default function BookRow({ book, onUpdate, onDelete }) {
  const [isEdit, setIsEdit] = useState(false);
  const [firstName, setFirstName] = useState(book.firstName);
  const [lastName, setLastName] = useState(book.lastName);
  const [phone, setPhone] = useState(book.phone);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!firstName.trim()) e.firstName = "The first name is required";
    if (!lastName.trim())  e.lastName  = "The last name is required";
    if (!phone.trim())     e.phone     = "The phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onUpdate(book.id, { firstName: firstName.trim(), lastName: lastName.trim(), phone: phone.trim() });
    setIsEdit(false);
  };

  return (
    <tr className={isEdit ? "editing" : ""}>
      <td>{book.id}</td>
      <td>
        {isEdit ? (
          <>
            <input value={firstName} onChange={e=>setFirstName(e.target.value)} />
            {errors.firstName && <div className="error inline">{errors.firstName}</div>}
          </>
        ) : book.firstName}
      </td>
      <td>
        {isEdit ? (
          <>
            <input value={lastName} onChange={e=>setLastName(e.target.value)} />
            {errors.lastName && <div className="error inline">{errors.lastName}</div>}
          </>
        ) : book.lastName}
      </td>
      <td>
        {isEdit ? (
          <>
            <input value={phone} onChange={e=>setPhone(e.target.value)} />
            {errors.phone && <div className="error inline">{errors.phone}</div>}
          </>
        ) : book.phone}
      </td>
      <td>
        {isEdit ? (
          <>
            <button type="button" className="btn save" onClick={handleSave}>Save</button>
            <button type="button" className="btn cancel" onClick={() => setIsEdit(false)}>Cancel</button>
          </>
        ) : (
          <>
            <button type="button" className="btn edit" onClick={() => setIsEdit(true)}>Edit</button>
            <button type="button" className="btn del" onClick={() => onDelete(book.id)}>Delete</button>
          </>
        )}
      </td>
    </tr>
  );
}
