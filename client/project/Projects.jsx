import React, { useEffect, useState } from "react";
import auth from "../lib/auth-helper.js";
import * as api from "./api-project.js";
import NewProject from "./NewProject.jsx";
import EditProject from "./EditProject.jsx";
import DeleteProject from "./DeleteProject.jsx";

export default function Projects() {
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

  const save = async (project) => {
    setBusy(true); setError("");
    try {
      if (editing) await api.update(editing._id, project, session.token);
      else await api.create(project, session.token);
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
      {isAdmin && <div><h3>{editing ? "Edit Project" : "Add Project"}</h3>{editing ? <EditProject initialValue={editing} onSubmit={save} onCancel={() => setEditing(null)} busy={busy} /> : <NewProject onSubmit={save} busy={busy} />}</div>}
      {items.length === 0 && !error && <p>No projects have been added yet.</p>}
      {items.map((item) => (
        <article className="container" key={item._id}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.link && <p><a href={item.link} target="_blank" rel="noreferrer">View Project</a></p>}
          {isAdmin && <div><button type="button" onClick={() => setEditing(item)}>Edit</button>{" "}<DeleteProject onDelete={() => remove(item)} /></div>}
        </article>
      ))}
    </section>
  );
}
