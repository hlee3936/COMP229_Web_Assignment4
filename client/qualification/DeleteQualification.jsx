import React from "react";
export default function DeleteQualification({ onDelete, busy = false }) {
  return <button type="button" onClick={onDelete} disabled={busy}>{busy ? "Deleting..." : "Delete"}</button>;
}
