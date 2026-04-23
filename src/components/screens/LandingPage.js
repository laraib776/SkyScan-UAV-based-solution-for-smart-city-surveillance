import React from 'react';
import { Link } from 'react-router-dom';
import VideoBackground from '../videos/traffic.mp4'; // Ensure correct path

export default function LandingPage() {
    return (
        <div style={styles.landingContainer}>
            {/* Background Video */}
            <video autoPlay loop muted style={styles.backgroundVideo}>
                <source src={VideoBackground} type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <header style={styles.overlay}>
                <h1 style={styles.landingTitle}>Intelligent UAV Traffic Monitoring</h1>
                <p style={styles.landingSubtitle}>Experience the future of AI-driven aerial surveillance</p>
                <div style={styles.buttonContainer}>
                    <Link to="/login">
                        <button style={{ ...styles.landingButton, ...styles.loginButton }}>Log In</button>
                    </Link>
                    <Link to="/register">
                        <button style={{ ...styles.landingButton, ...styles.registerButton }}>Register</button>
                    </Link>
                </div>
            </header>
        </div>
    );
}

const styles = {
    landingContainer: {
        width: '100%',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: 'white',
        fontFamily: "'Arial', sans-serif",
    },
    backgroundVideo: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        zIndex: -1,
    },
    overlay: {
        background: 'rgba(0, 0, 0, 0.6)', // Semi-transparent dark overlay for readability
        padding: '50px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(255, 255, 255, 0.1)',
        zIndex: 1,
    },
    landingTitle: {
        fontSize: '2.5rem',
        fontWeight: 'bold',
        marginBottom: '10px',
        textTransform: 'uppercase',
    },
    landingSubtitle: {
        fontSize: '1.2rem',
        marginBottom: '20px',
        opacity: 0.8,
    },
    buttonContainer: {
        display: 'flex',
        gap: '15px',
        justifyContent: 'center',
    },
    landingButton: {
        border: 'none',
        padding: '12px 24px',
        fontSize: '1rem',
        fontWeight: 'bold',
        color: 'white',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'all 0.3s ease-in-out',
    },
    loginButton: {
        background: 'linear-gradient(135deg, #007bff, #00c6ff)',
    },
    registerButton: {
        background: 'linear-gradient(135deg, #ff416c, #ff4b2b)',
    },
};
