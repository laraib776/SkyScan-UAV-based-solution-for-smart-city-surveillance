
// export default App;
// import React from 'react'
// import "./index.css"
// import Singnup from './components/screens/signup.js'
// import { BrowserRouter,Routes, Route } from 'react-router-dom'
// import Login from './components/screens/login.js'
// import Home from './components/screens/Home.js'
 

// const App = () => {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path='/' element={<Singnup/>} />
//         <Route path='/login' element={<Login/>} />
//         <Route path='/home' element={<Home/>} />

//       </Routes>
//     </BrowserRouter>
//   )
// }
 
// export default App
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/screens/Dashboard';
import LandingPage from './components/screens/LandingPage';
import LoginPage from './components/screens/LoginPage';
import RegisterPage from './components/screens/RegisterPage';
import ForgetPasswordPage from './components/screens/ForgetPasswordPage';
import HomePage from './components/screens/HomePage';

import './App.css';

export default function App() {
    return (
        <Router>
            <div>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/forget-password" element={<ForgetPasswordPage />} />
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                </Routes>
            </div>
        </Router>
    );
}
