import React, { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import auth from "./auth-helper.js";
import { signin } from "./api-auth.js";

export default function Signin() {
  const location = useLocation();

  const [values, setValues] = useState({
    email: "",
    password: "",
    error: "",
    busy: false,
    redirect: false,
  });

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setValues((current) => ({ ...current, error: "", busy: true }));

    try {
      const data = await signin({
        email: values.email,
        password: values.password,
      });

      if (data.error) {
        setValues((current) => ({
          ...current,
          error: data.error,
          busy: false,
        }));
        return;
      }

      auth.authenticate(data, () => {
        setValues((current) => ({
          ...current,
          busy: false,
          redirect: true,
        }));
      });
    } catch (error) {
      setValues((current) => ({
        ...current,
        error: error.message || "Could not sign in.",
        busy: false,
      }));
    }
  };

  if (values.redirect) {
    const destination = location.state?.from || "/";
    return <Navigate to={destination} replace />;
  }

  return (
    <div>
      <h2>Sign In</h2>

      <form className="container multiple" onSubmit={handleSubmit}>
        <label className="multiple__text" htmlFor="signin-email">
          Email:
        </label>
        <input
          className="multiple__input"
          id="signin-email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          required
        />

        <label className="multiple__text" htmlFor="signin-password">
          Password:
        </label>
        <input
          className="multiple__input"
          id="signin-password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          required
        />

        {values.error && <p role="alert">{values.error}</p>}

        <button
          className="multiple__button"
          type="submit"
          disabled={values.busy}
        >
          {values.busy ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p>
        Need an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}