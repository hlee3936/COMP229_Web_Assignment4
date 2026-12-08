const signin = async (user) => {
  try {
    const response = await fetch("/auth/signin", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(user),
    });
    return await response.json();
  } catch (err) {
    return { error: err.message || "Could not reach the server" };
  }
};
const signout = async () => {
  try {
    const response = await fetch("/auth/signout", { method: "GET", credentials: "include" });
    return await response.json();
  } catch (err) {
    return { error: err.message || "Could not reach the server" };
  }
};
export { signin, signout };


