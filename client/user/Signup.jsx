import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { create } from "./api-user.js";

export default function Signup() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const data = await create(values);

      if (data.error) {
        setError(data.error);
        return;
      }

      window.alert("Account created. Please sign in.");
      navigate("/signin");
    } catch (err) {
      setError(err.message || "Could not create the account.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <h2>Sign Up</h2>

      <form className="container multiple" onSubmit={handleSubmit}>
        <label className="multiple__text" htmlFor="signup-name">Name:</label>
        <input
          className="multiple__input"
          id="signup-name"
          name="name"
          value={values.name}
          onChange={handleChange}
          required
        />

        <label className="multiple__text" htmlFor="signup-email">Email:</label>
        <input
          className="multiple__input"
          id="signup-email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          required
        />

        <label className="multiple__text" htmlFor="signup-password">Password:</label>
        <input
          className="multiple__input"
          id="signup-password"
          name="password"
          type="password"
          minLength="6"
          value={values.password}
          onChange={handleChange}
          required
        />

        {error && <p role="alert">{error}</p>}

        <button className="multiple__button" type="submit" disabled={busy}>
          {busy ? "Creating..." : "Create Account"}
        </button>
      </form>

      <p>
        Already have an account? <Link to="/signin">Sign In</Link>
      </p>
    </div>
  );
}