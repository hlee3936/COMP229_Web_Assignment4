import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import auth from '../lib/auth-helper.js';

export default function Layout() {
    const location = useLocation();
    const navigate = useNavigate();
    const [session, setSession] = useState(() => auth.isAuthenticated());

    useEffect(() => {
        setSession(auth.isAuthenticated());
    }, [location.pathname]);

    const handleSignOut = () => {
        auth.clearJWT(() => {
            setSession(false);
            navigate('/', { replace: true });
        });
    };

    const authButtonStyle = {
        display: 'inline-block',
        padding: '8px 16px',
        backgroundColor: '#007bff',
        color: '#ffffff',
        textDecoration: 'none',
        border: 'none',
        borderRadius: '4px',
        fontWeight: 'bold',
        fontSize: '0.95rem',
        fontFamily: 'inherit',
        transition: 'background-color 0.2s ease',
        cursor: 'pointer',
    };

    return (
        <div>
            <div>
                <img
                    src="/logo.png"
                    alt="Logo"
                    style={{ width: 100, marginTop: '10px' }}
                />
            </div>

            <h2>
                Hwanhui Lee's <br />
                Portfolio
            </h2>

            <nav>
                <Link to="/">Home</Link> |{' '}
                <Link to="/about">About</Link> |{' '}
                <Link to="/education">Education</Link> |{' '}
                <Link to="/project">Project</Link> |{' '}
                <Link to="/services">Services</Link> |{' '}
                <Link to="/contact">Contact</Link>
                {' | '}

                {session ? (
                    <button
                        type="button"
                        onClick={handleSignOut}
                        style={authButtonStyle}
                    >
                        Sign Out
                    </button>
                ) : (
                    <Link to="/signin" style={authButtonStyle}>
                        Sign In
                    </Link>
                )}
            </nav>

            <hr />
        </div>
    );
}