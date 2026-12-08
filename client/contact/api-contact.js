const base = "/api/contacts";
const headers = (token) => ({ Accept: "application/json", "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) });
const parse = async (response) => {
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
};
export const create = async (contact) => parse(await fetch(base, { method: "POST", headers: headers(), body: JSON.stringify(contact) }));
export const list = async (token, signal) => parse(await fetch(base, { headers: headers(token), signal }));
export const read = async (id, token, signal) => parse(await fetch(`${base}/${id}`, { headers: headers(token), signal }));
export const update = async (id, contact, token) => parse(await fetch(`${base}/${id}`, { method: "PUT", headers: headers(token), body: JSON.stringify(contact) }));
export const remove = async (id, token) => parse(await fetch(`${base}/${id}`, { method: "DELETE", headers: headers(token) }));
