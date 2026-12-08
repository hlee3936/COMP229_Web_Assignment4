import React, { useEffect, useState } from "react";

const emptyProject = { title: "", description: "", link: "" };

export default function NewProject({ initialValue, onSubmit, onCancel, busy = false }) {
  const [values, setValues] = useState(initialValue || emptyProject);
  useEffect(() => setValues(initialValue || emptyProject), [initialValue]);
  const change = (event) => setValues({ ...values, [event.target.name]: event.target.value });
  const submit = (event) => { event.preventDefault(); onSubmit(values); };

  return (
    <form className="container multiple" onSubmit={submit}>
      <label className="multiple__text">Project title:</label>
      <input className="multiple__input" name="title" value={values.title} onChange={change} required />
      <label className="multiple__text">Description:</label>
      <textarea className="multiple__textarea" name="description" value={values.description || ""} onChange={change} />
      <label className="multiple__text">Project link:</label>
      <input className="multiple__input" name="link" type="url" value={values.link || ""} onChange={change} />
      <button className="multiple__button" type="submit" disabled={busy}>{busy ? "Saving..." : "Save Project"}</button>
      {onCancel && <button className="multiple__button" type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
