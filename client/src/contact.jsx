import React, { useEffect, useState } from "react";
import "./contact.css";
import auth from "../lib/auth-helper.js";
import * as contactApi from "../contact/api-contact.js";

export default function Contact() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        contactNumber: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");
    const [contacts, setContacts] = useState([]);
    const [editing, setEditing] = useState(null);
    const session = auth.isAuthenticated();
    const isAdmin = session?.user?.role === "admin";

    useEffect(() => {
        if (!isAdmin) return undefined;
        const controller = new AbortController();
        contactApi.list(session.token, controller.signal)
            .then(setContacts)
            .catch((err) => { if (err.name !== "AbortError") setError(err.message); });
        return () => controller.abort();
    }, [isAdmin, session?.token]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setStatus("");
        try {
            await contactApi.create(formData);
            setStatus("Your message was sent successfully.");
            setFormData({ firstName: "", lastName: "", contactNumber: "", email: "", message: "" });
        } catch (err) {
            setError(err.message || "Could not send your message.");
        }
    };

    const updateContact = async (event) => {
        event.preventDefault();
        try {
            await contactApi.update(editing._id, editing, session.token);
            setContacts((items) => items.map((item) => item._id === editing._id ? editing : item));
            setEditing(null);
        } catch (err) { setError(err.message); }
    };

    const deleteContact = async (item) => {
        if (!window.confirm(`Delete the message from ${item.firstname}?`)) return;
        try {
            await contactApi.remove(item._id, session.token);
            setContacts((items) => items.filter((entry) => entry._id !== item._id));
        } catch (err) { setError(err.message); }
    };

    return (
        <div className="contact-page">
            <h2>Contact Page</h2>

            <div className="container">
                <h3>
                    {/* my info */}
                    Hwanhui Lee<br />
                    Email: Hwan396812@gmail.com<br />
                    Number: 647-446-3936
                </h3>
            </div>

            <form onSubmit={handleSubmit} className="multiple">
                {status && <p role="status">{status}</p>}
                {error && <p role="alert">{error}</p>}
                <label className="multiple__text" htmlFor="firstName">
                    First Name:
                </label>
                <input
                    type="text"
                    id="firstName"
                    className="multiple__input"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                />

                <label className="multiple__text" htmlFor="lastName">
                    Last Name:
                </label>
                <input
                    type="text"
                    id="lastName"
                    className="multiple__input"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                />

                <label className="multiple__text" htmlFor="contactNumber">
                    Contact Number:
                </label>
                <input
                    type="tel"
                    id="contactNumber"
                    className="multiple__input"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    required
                />

                <label className="multiple__text" htmlFor="email">
                    Email Address:
                </label>
                <input
                    type="email"
                    id="email"
                    className="multiple__input"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label className="multiple__text" htmlFor="message">
                    Message:
                </label>
                <textarea
                    id="message"
                    className="multiple__textarea"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                />

                <button className="multiple__button" type="submit">
                    Send Message
                </button>
            </form>

            {isAdmin && (
                <section>
                    <h2>Contact Messages</h2>
                    {contacts.map((item) => (
                        <div className="container" key={item._id}>
                            {editing?._id === item._id ? (
                                <form className="multiple" onSubmit={updateContact}>
                                    <input className="multiple__input" aria-label="First name" value={editing.firstname || ""} onChange={(e) => setEditing({ ...editing, firstname: e.target.value })} />
                                    <input className="multiple__input" aria-label="Last name" value={editing.lastname || ""} onChange={(e) => setEditing({ ...editing, lastname: e.target.value })} />
                                    <input className="multiple__input" aria-label="Contact number" value={editing.contactNumber || ""} onChange={(e) => setEditing({ ...editing, contactNumber: e.target.value })} />
                                    <input className="multiple__input" aria-label="Email" type="email" value={editing.email || ""} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
                                    <textarea className="multiple__textarea" aria-label="Message" value={editing.message || ""} onChange={(e) => setEditing({ ...editing, message: e.target.value })} />
                                    <button className="multiple__button" type="submit">Save</button>
                                    <button className="multiple__button" type="button" onClick={() => setEditing(null)}>Cancel</button>
                                </form>
                            ) : (
                                <>
                                    <h3>{item.firstname} {item.lastname}</h3>
                                    <p>{item.email} · {item.contactNumber}</p>
                                    <p>{item.message}</p>
                                    <button type="button" onClick={() => setEditing({ ...item })}>Edit</button>{" "}
                                    <button type="button" onClick={() => deleteContact(item)}>Delete</button>
                                </>
                            )}
                        </div>
                    ))}
                    {contacts.length === 0 && <p>No messages yet.</p>}
                </section>
            )}
        </div>
    );
}
