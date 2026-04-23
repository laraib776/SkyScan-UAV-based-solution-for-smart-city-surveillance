// import React from 'react';
// import { Link } from 'react-router-dom';
// import VideoBackground from '../videos/traffic.mp4'; // Ensure correct path

// export default function SignInPage() {
//     return (
//         <div style={styles.signinContainer}>
//             {/* Background Video */}
//             <video autoPlay loop muted style={styles.backgroundVideo}>
//                 <source src={VideoBackground} type="video/mp4" />
//                 Your browser does not support the video tag.
//             </video>

//             <div style={styles.overlay}>
//                 <div style={styles.signinBox}>
//                     <h2 style={styles.title}>Welcome Back</h2>
//                     <p style={styles.subtitle}>Secure AI-driven UAV Monitoring</p>

//                     <form action="/home">
//                         <p>
//                             <label style={styles.label}>Username or Email</label><br />
//                             <input 
//                                 type="text" 
//                                 name="first_name" 
//                                 required 
//                                 placeholder="Username or Email"
//                                 style={{...styles.input, '::placeholder': styles.inputPlaceholder}}
//                             />
//                         </p>
//                         <p>
//                             <label style={styles.label}>Password</label>
//                             <Link to="/forget-password">
//                                 <span style={styles.rightLabel}>Forgot Password?</span>
//                             </Link>
//                             <br />
//                             <input 
//                                 type="password" 
//                                 name="password" 
//                                 required 
//                                 placeholder="Enter your password"
//                                 style={{...styles.input, '::placeholder': styles.inputPlaceholder}} 
//                             />
//                         </p>
//                         <p>
//                             <button type="submit" style={styles.submitButton}>Login</button>
//                         </p>
//                     </form>

//                     <footer>
//                         <p style={styles.footerText}>New here? <Link to="/register" style={styles.link}>Create an account</Link></p>
//                         <p><Link to="/" style={styles.link}>Back to Homepage</Link></p>
//                     </footer>
//                 </div>
//             </div>
//         </div>
//     );
// }
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebaseConfig'; // Import Firebase auth
import VideoBackground from '../videos/traffic.mp4';

export default function SignInPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/home'); // Redirect after successful login
        } catch (err) {
            setError('Invalid email or password');
        }
    };

    return (
        <div style={styles.signinContainer}>
            <video autoPlay loop muted style={styles.backgroundVideo}>
                <source src={VideoBackground} type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <div style={styles.overlay}>
                <div style={styles.signinBox}>
                    <h2 style={styles.title}>Welcome Back</h2>
                    <p style={styles.subtitle}>Secure AI-driven UAV Monitoring</p>

                    <form onSubmit={handleLogin}>
                        {error && <p style={styles.error}>{error}</p>}
                        <p>
                            <label style={styles.label}>Email</label><br />
                            <input 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required 
                                placeholder="Enter your email"
                                style={styles.input}
                            />
                        </p>
                        <p>
                            <label style={styles.label}>Password</label>
                            <Link to="/forget-password">
                                <span style={styles.rightLabel}>Forgot Password?</span>
                            </Link>
                            <br />
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                                placeholder="Enter your password"
                                style={styles.input} 
                            />
                        </p>
                        <p>
                            <button type="submit" style={styles.submitButton}>Login</button>
                        </p>
                    </form>

                    <footer>
                        <p style={styles.footerText}>New here? <Link to="/register" style={styles.link}>Create an account</Link></p>
                        <p><Link to="/" style={styles.link}>Back to Homepage</Link></p>
                    </footer>
                </div>
            </div>
        </div>
    );
}

const styles = {
    signinContainer: {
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
    signinBox: {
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
    inputPlaceholder: {
        // fontSize: '0.85rem', // Smaller placeholder font
        color: 'gray',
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
    rightLabel: {
        float: 'right',
        fontSize: '12px',
        color: 'gray',
        cursor: 'pointer',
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

// allowed user are:
// user123@gmail.com passw:lbk123


// laraibkhalid819@gmail.com passw:lbk123


// laraibkhalid776@gmail.com passw:lbk123