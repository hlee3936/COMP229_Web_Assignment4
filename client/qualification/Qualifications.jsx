import React, { useEffect, useState } from "react";
import auth from "../lib/auth-helper.js";
import * as api from "./api-qualification.js";
import NewQualification from "./NewQualification.jsx";
import EditQualification from "./EditQualification.jsx";
import DeleteQualification from "./DeleteQualification.jsx";

export default function Qualifications() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const session = auth.isAuthenticated();
  const isAdmin = session?.user?.role === "admin";
  const load = async (signal) => {
    try { setItems(await api.list(signal)); setError(""); }
    catch (err) { if (err.name !== "AbortError") setError(err.message); }
  };
  useEffect(() => { const controller = new AbortController(); load(controller.signal); return () => controller.abort(); }, []);
  const save = async (item) => {
    setBusy(true); setError("");
    try {
      if (editing) await api.update(editing._id, item, session.token);
      else await api.create(item, session.token);
      setEditing(null); await load();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };
  const remove = async (item) => {
    if (!window.confirm(`Delete ${item.title}?`)) return;
    try { await api.remove(item._id, session.token); setItems(items.filter((entry) => entry._id !== item._id)); }
    catch (err) { setError(err.message); }
  };
  return (
    <section>
      {error && <p role="alert">{error}</p>}
      {isAdmin && <div><h3>{editing ? "Edit Qualification" : "Add Qualification"}</h3>{editing ? <EditQualification initialValue={editing} onSubmit={save} onCancel={() => setEditing(null)} busy={busy} /> : <NewQualification onSubmit={save} busy={busy} />}</div>}
      {items.length === 0 && !error && <p>No education or qualifications have been added yet.</p>}
      {items.map((item) => (
        <article className="container" key={item._id}>
          <h3>{item.title}</h3>
          {item.institution && <p>{item.institution}</p>}
          {item.startDate && <p>Started: {new Date(item.startDate).toLocaleDateString()}</p>}
          {item.completion && <p>Completed: {new Date(item.completion).toLocaleDateString()}</p>}
          {item.description && <p>{item.description}</p>}
          {isAdmin && <div><button type="button" onClick={() => setEditing(item)}>Edit</button>{" "}<DeleteQualification onDelete={() => remove(item)} /></div>}
        </article>
      ))}
    </section>
  );
}
