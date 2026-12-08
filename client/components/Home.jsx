import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
    return (
        <div>
            <h3>Welcome to My Portfolio</h3>
            <div className="container">
                <h4>If you want to know about me,</h4>
                <Link to="/about">Click Here</Link>
            </div>

            <div className="container">
                <h4>Mission Statements</h4>
                <p>"Building simple, fast, and efficient software."</p>
                <p>"Designing user-friendly applications that present relevant information."</p>
            </div>
        </div>
    )
}
