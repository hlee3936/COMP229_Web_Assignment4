import React from 'react'
import './about.css'

export default function About() {
    return (
        <div>
            <img src="/profile.jpg" alt="Profile"/>
            
            <h2>Hwanhui Lee</h2>
            
            <div className="container">
                {/* about me */}
                <p>"Hi, I'm Hwanhui Lee. I'm studying software engineering at Centennial College. <br />
                I hope we can work together in the future. <br />
                Thank you for visiting my portfolio!"</p>
            </div>

            <a href="/resume.pdf" target="_blank" >
                View Resume (PDF)
            </a>
        </div>
    )
}