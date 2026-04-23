import React from 'react';
import { Link } from 'react-router-dom';
import VideoBackground from '../videos/traffic.mp4'; // Ensure correct path

export default function ForgetPasswordPage() {
    return (
        <div style={styles.container}>
            {/* Background Video */}
            <video autoPlay loop muted style={styles.backgroundVideo}>
                <source src={VideoBackground} type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <div style={styles.overlay}>
                <div style={styles.formBox}>
                    <h2 style={styles.title}>Reset Your Password</h2>
                    <p style={styles.subtitle}>Enter your email address and we will send you a new password</p>
                    <form action="/login">
                        <p>
                            <label style={styles.label}>Email address</label><br/>
                            <input type="email" name="email" required style={styles.input} />
                        </p>
                        <p>
                            <button type="submit" style={styles.submitButton}>Send Password Reset Email</button>
                        </p>
                    </form>
                    <footer>
                        <p style={styles.footerText}>First time? <Link to="/register" style={styles.link}>Create an account</Link></p>
                        <p><Link to="/" style={styles.link}>Back to Homepage</Link></p>
                    </footer>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        width: '100%',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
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
        background: 'rgba(0, 0, 0, 0.5)', // Semi-transparent dark overlay
        width: '100%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    formBox: {
        background: 'rgba(255, 255, 255, 0.1)', // Glassmorphism effect
        backdropFilter: 'blur(10px)',
        borderRadius: '15px',
        padding: '30px',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)',
        width: '350px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    title: {
        fontSize: '2rem',
        fontWeight: 'bold',
        color: 'white',
        marginBottom: '10px',
    },
    subtitle: {
        fontSize: '1rem',
        color: '#ddd',
        marginBottom: '20px',
    },
    label: {
        color: 'gray',
        fontWeight: 'bold',
        fontSize: '0.9rem',
    },
    input: {
        width: '100%',
        padding: '10px',
        marginTop: '5px',
        marginBottom: '15px',
        border: '2px solid rgb(99, 99, 115)', 
        borderRadius: '5px',
        background: 'white', 
        color: 'black',
        fontSize: '1rem',
        outline: 'none',
        transition: 'all 0.3s ease-in-out',
    },
    submitButton: {
        width: '100%',
        padding: '10px',
        background: 'linear-gradient(135deg, #1e1e2f, #3e3e5f)',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '1rem',
        fontWeight: 'bold',
        transition: 'all 0.3s ease-in-out',
        boxShadow: '0 0 15px rgba(30, 30, 47, 0.5)',
    },
    footerText: {
        color: '#ddd',
        fontSize: '0.9rem',
        marginTop: '15px',
    },
    link: {
        color: 'white',
        fontWeight: 'bold',
    }
};