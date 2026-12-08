import React, { useEffect, useState } from "react";

const empty = { title: "", institution: "", startDate: "", completion: "", description: "" };
export default function NewQualification({ initialValue, onSubmit, onCancel, busy = false }) {
  const [values, setValues] = useState(initialValue || empty);
  useEffect(() => {
    if (!initialValue) { setValues(empty); return; }
    setValues({ ...initialValue, startDate: initialValue.startDate?.slice(0, 10) || "", completion: initialValue.completion?.slice(0, 10) || "" });
  }, [initialValue]);
  const change = (event) => setValues({ ...values, [event.target.name]: event.target.value });
  const submit = (event) => { event.preventDefault(); onSubmit(values); };
  return (
    <form className="container multiple" onSubmit={submit}>
      <label className="multiple__text">Qualification:</label>
      <input className="multiple__input" name="title" value={values.title} onChange={change} required />
      <label className="multiple__text">School or institution:</label>
      <input className="multiple__input" name="institution" value={values.institution || ""} onChange={change} />
      <label className="multiple__text">Start date:</label>
      <input className="multiple__input" name="startDate" type="date" value={values.startDate || ""} onChange={change} />
      <label className="multiple__text">Completion date:</label>
      <input className="multiple__input" name="completion" type="date" value={values.completion || ""} onChange={change} />
      <label className="multiple__text">Description:</label>
      <textarea className="multiple__textarea" name="description" value={values.description || ""} onChange={change} />
      <button className="multiple__button" type="submit" disabled={busy}>{busy ? "Saving..." : "Save Qualification"}</button>
      {onCancel && <button className="multiple__button" type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
