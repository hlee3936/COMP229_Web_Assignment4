const base = "/api/qualifications";
const authHeaders = (token) => ({ Accept: "application/json", "Content-Type": "application/json", Authorization: `Bearer ${token}` });
const parse = async (response) => {
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
};
export const list = async (signal) => parse(await fetch(base, { signal }));
export const create = async (qualification, token) => parse(await fetch(base, { method: "POST", headers: authHeaders(token), body: JSON.stringify(qualification) }));
export const read = async (id, signal) => parse(await fetch(`${base}/${id}`, { signal }));
export const update = async (id, qualification, token) => parse(await fetch(`${base}/${id}`, { method: "PUT", headers: authHeaders(token), body: JSON.stringify(qualification) }));
export const remove = async (id, token) => parse(await fetch(`${base}/${id}`, { method: "DELETE", headers: authHeaders(token) }));
