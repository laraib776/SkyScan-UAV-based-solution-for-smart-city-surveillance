// import React from 'react';
// import { Link } from 'react-router-dom';
// import VideoBackground from '../videos/traffic.mp4'; // Ensure correct path

// export default function SignUpPage() {
//     return (
//         <div style={styles.signupContainer}>
//             {/* Background Video */}
//             <video autoPlay loop muted style={styles.backgroundVideo}>
//                 <source src={VideoBackground} type="video/mp4" />
//                 Your browser does not support the video tag.
//             </video>
            
//             <div style={styles.overlay}>
//                 <div style={styles.signupBox}>
//                     <h2 style={styles.title}>Join Us</h2>
//                     <h5 style={styles.subtitle}>Create your personal account</h5>
                    
//                     <form action="/home">
//                         <p>
//                             <label style={styles.label}>Username</label><br />
//                             <input type="text" name="first_name" required placeholder="Enter your username" style={styles.input} />
//                         </p>
//                         <p>
//                             <label style={styles.label}>Email address</label><br />
//                             <input type="email" name="email" required placeholder="Enter your email" style={styles.input} />
//                         </p>
//                         <p>
//                             <label style={styles.label}>Password</label><br />
//                             <input type="password" name="password" required placeholder="Enter your password" style={styles.input} />
//                         </p>
//                         <p style={styles.checkboxContainer}>
//                             <input type="checkbox" name="checkbox" id="checkbox" required />
//                             <span style={styles.checkboxText}> I agree to all statements in 
//                                 <a href="https://google.com" target="_blank" rel="noopener noreferrer" style={styles.link1}> terms of service</a>.
//                             </span>
//                         </p>
//                         <p>
//                             <button type="submit" style={styles.submitButton}>Register</button>
//                         </p>
//                     </form>
//                     <footer>
//                         <p><Link to="/" style={styles.link2}>Back to Homepage</Link></p>
//                     </footer>
//                 </div>
//             </div>
//         </div>
//     );
// }
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db, createUserWithEmailAndPassword, setDoc, doc } from '../../firebaseConfig'; // Import Firebase
import VideoBackground from '../videos/traffic.mp4';

export default function SignUpPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Save user details in Firestore with pending role
            await setDoc(doc(db, "users", user.uid), {
                name: name,
                email: email,
                uid: user.uid,
                role: "pending", // Requires admin approval
            });

            alert("Registration successful! Await admin approval.");
            navigate('/'); // Redirect to homepage or login
        } catch (err) {
            setError("Failed to create an account. Try again.");
        }
    };

    return (
        <div style={styles.signupContainer}>
            <video autoPlay loop muted style={styles.backgroundVideo}>
                <source src={VideoBackground} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            
            <div style={styles.overlay}>
                <div style={styles.signupBox}>
                    <h2 style={styles.title}>Join Us</h2>
                    <h5 style={styles.subtitle}>Create your personal account</h5>

                    <form onSubmit={handleSignUp}>
                        {error && <p style={styles.error}>{error}</p>}
                        <p>
                            <label style={styles.label}>Username</label><br />
                            <input 
                                type="text" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required 
                                placeholder="Enter your username"
                                style={styles.input}
                            />
                        </p>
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
                            <label style={styles.label}>Password</label><br />
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                                placeholder="Enter your password"
                                style={styles.input}
                            />
                        </p>
                        <p style={styles.checkboxContainer}>
                            <input type="checkbox" name="checkbox" id="checkbox" required />
                            <span style={styles.checkboxText}> I agree to all statements in 
                                <a href="https://google.com" target="_blank" rel="noopener noreferrer" style={styles.link1}> terms of service</a>.
                            </span>
                        </p>
                        <p>
                            <button type="submit" style={styles.submitButton}>Register</button>
                        </p>
                    </form>

                    <footer>
                        <p><Link to="/" style={styles.link2}>Back to Homepage</Link></p>
                    </footer>
                </div>
            </div>
        </div>
    );
}


const styles = {
    signupContainer: {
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
        background: 'rgba(0, 0, 0, 0.5)',
        width: '100%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    signupBox: {
        background: 'rgba(255, 255, 255, 0.1)',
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
    checkboxContainer: {
        textAlign: 'left',
        fontSize: '14px',
        marginBottom: '15px',
    },
    checkboxText: {
        color: 'black', // Updated to black
        fontSize: '0.9rem',
    },
    link1: {
        color: 'gray',
        textDecoration: 'none',
        fontWeight: 'bold',
    },
    link2: {
        color: 'white',
        textDecoration: 'none',
        fontWeight: 'bold',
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
};
