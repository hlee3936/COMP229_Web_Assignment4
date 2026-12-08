import { signout } from "./api-auth.js";
const auth = {
  isAuthenticated() {
    if (typeof window === "undefined") return false;
    try { return JSON.parse(sessionStorage.getItem("jwt")) || false; }
    catch { sessionStorage.removeItem("jwt"); return false; }
  },
  authenticate(jwt, cb) {
    if (typeof window !== "undefined")
      sessionStorage.setItem("jwt", JSON.stringify(jwt));
    cb();
  },
  clearJWT(cb) {
    if (typeof window !== "undefined") sessionStorage.removeItem("jwt");
    signout().finally(() => {
      if (typeof cb === "function") cb();
    });
  },
  updateUser(user, cb) {
if (typeof window !== "undefined") {
if (sessionStorage.getItem("jwt")) {
let auth = JSON.parse(sessionStorage.getItem("jwt"));
 auth.user = user;
 sessionStorage.setItem("jwt", JSON.stringify(auth));
    if (typeof cb === "function") cb();
 }
 }
 },

};
export default auth;

