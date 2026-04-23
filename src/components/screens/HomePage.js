
// import React, { useEffect } from "react";
// import { Link } from "react-router-dom";
// import droneImage from "../images/drone1.png";
// import droneImagesecond from "../images/drone2.png";
// import logo from "../images/drone1.png"
// import note from "../images/note.png"
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faTwitter, faFacebook, faInstagram, faSkype, faLinkedin } from "@fortawesome/free-brands-svg-icons";
// import { color } from "framer-motion";
// // import '@fortawesome/fontawesome-free/css/all.min.css';
// import '@fortawesome/fontawesome-free/css/all.min.css';


// const HomePage = () => {
//   useEffect(() => {
//     const handleScroll = () => {
//       const drone = document.querySelector(".drone-image");
//       if (drone) {
//         let scrollY = window.scrollY;
//         drone.style.transform = `translateY(${scrollY * 0.5}px)`;
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div className="homepage">
//       <style>
//         {`
//         body, html {
//           margin: 0;
//           padding: 0;
//           font-family: Arial, sans-serif;
//           scroll-behavior: smooth;
//         }

//         .navbar {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           background: linear-gradient(135deg, #00c6ff, #007bff);
//           padding: 15px 20px;
//           position: fixed;
//           width: 100%;
//           top: 0;
//           z-index: 1000;
//           box-shadow: 0 0 15px rgba(0, 198, 255, 0.5);
//           border-radius: 8px;
//         }

//         .navbar .logo {
//           color: white;
//           font-size: 24px;
//           font-weight: bold;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .logo-image {
//           width: 40px;
//           height: 40px;
//           border-radius: 50%;
//           border: 2px solid white;
//           object-fit: cover;
//         }

//         .navbar ul {
//           list-style: none;
//           display: flex;
//           gap: 20px;
//         }

//         .navbar ul li {
//           display: inline;
//         }

//         .navbar ul li a {
//           text-decoration: none;
//           color: white;
//           font-weight: bold;
//           padding: 8px 16px;
//           border-radius: 8px;
//           transition: all 0.3s ease-in-out;
//         }

//         .navbar ul li a:hover {
//           background: rgba(255, 255, 255, 0.2);
//         }
//   .logo {
//   display: flex;
//   align-items: center;
//   gap: 10px;
// }

// .logo-image {
//   width: 40px;  /* Adjust as needed */
//   height: 40px; /* Make it a square */
//   border-radius: 55%; /* Make it circular */
//   border: 2px solid white; /* White border */
//   object-fit: cover; /* Ensure it scales properly */
// }


//         .hero {
//           height: 100vh;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           align-items: center;
//           text-align: center;
//           background: linear-gradient(135deg, #00c6ff, #007bff);
//           color: white;
//           padding: 20px;
//         }

//         .hero h1 {
//           font-size: 36px;
//           margin-bottom: 10px;
//           font-weight: bold;
//         }

//         .hero p {
//           font-size: 18px;
//           max-width: 600px;
//         }

//         .drone-image1 {
//           width: 250px;
//           animation: float 3s infinite ease-in-out;
//         }

//         .drone-image {
//           width: 250px;
//           animation: float 3s infinite ease-in-out;
//         }

//         @keyframes float {
//           0%, 100% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-10px);
//           }
//         }
        







//   .innovation-section {
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   padding: 50px;
//   background-color: #f8f9fa; /* Light background */
//   position: relative;
// }


// .features-list {
//   list-style: none;
//   padding: 0;
// }

// .features-list li {
//   display: flex;
//   align-items: flex-start;
//   gap: 15px;
//   margin-bottom: 15px;
// }

// .icon {
//   font-size: 16px;
//   color: #333; /* Subtle black for elegance */
//   padding: 5px;
//   border-radius: 50%;
//   background: #f0f0f0; /* Soft gray for a luxury effect */
//   width: 30px;
//   height: 30px;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// }

// .text {
//   display: flex;
//   flex-direction: column;
// }

// .label {
//   font-weight: bold;
//   font-size: 18px;
//   color: #111;
// }

// .description {
//   color: #555;
//   max-width: 600px; /* Proper width for readability */
//   text-align: justify;
// }




// .text-container {
//   max-width: 50%;
// }

// .text-container h2 {
//   font-size: 2.5rem;
//   font-weight: bold;
//   color: #222;
// }

// .text-container h3 {
//   font-size: 1.5rem;
//   font-weight: bold;
//   color: #444;
//   margin-bottom: 15px;
// }

// .text-container p {
//   font-size: 1.1rem;
//   line-height: 1.6;
//   color: #555;
// }

// .text-container ul {
//   list-style-type: none;
//   padding: 0;
//   margin-top: 10px;
// }

// .text-container ul li {
//   font-size: 1.1rem;
//   color: #444;
//   margin: 10px 0;
//   display: flex;
//   align-items: flex-start;
// }

// .text-container ul li .icon {
//   font-size: 1.3rem;
//   margin-right: 10px;
// }

// .text-container ul li .label1 {
//   font-weight: bold;
//   min-width: 90px; /* Ensures alignment */
//   display: inline-block;
//   color: #222;
// }
// .text-container ul li .label2 {
//   font-weight: bold;
//   min-width: 100px; /* Ensures alignment */
//   display: inline-block;
//   color: #222;
// }
// .text-container ul li .label3 {
//   font-weight: bold;
//   min-width: 125px; /* Ensures alignment */
//   display: inline-block;
//   color: #222;
// }

// .text-container ul li .description1 {
//   flex: 1; /* Ensures text stays aligned */
//   color: #444;
//   text-align: justify; /* Keeps text neat */
//   margin-left: 0px;
// }
// .text-container ul li .description2 {
//   flex: 1; /* Ensures text stays aligned */
//   color: #444;
// }  
//  .text-container ul li .description3 {
//   flex: 1; /* Ensures text stays aligned */
//   color: #444;
// } 


// .text-container p.italic-text {
//   font-size: 1rem;
//   color: #777;
//   font-style: italic;
//   margin-top: 15px;
// }

// /* Drone Image Styling */
// .drone-container {
//   position: relative;
//   width: 40%;
//   max-width: 500px;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// }

// .drone-image {
//   width: 100%;
//   animation: float 3s ease-in-out infinite;
//   position: relative;
//   z-index: 2; /* Ensures drone appears above shadow */
// }

// /* Shadow beneath the drone */
// .drone-container::after {
//   content: "";
//   position: absolute;
//   bottom: -10px; /* Adjusts shadow position */
//   width: 80%;
//   height: 20px;
//   background: rgba(0, 0, 0, 0.4); /* Dark gray shadow */
//   border-radius: 50%;
//   filter: blur(10px); /* Soft blur for a realistic effect */
//   z-index: 1;
// }

// @keyframes float {
//   0% { transform: translateY(0px); }
//   50% { transform: translateY(-10px); }
//   100% { transform: translateY(0px); }
// }








//   .footer {
//           background: linear-gradient(135deg, #00c6ff, #007bff);
//           color: white;
//           padding: 50px 20px 10px;
//           text-align: left;
//         }

// .footer-content {
//   display: flex;
//   justify-content: space-around;
//   flex-wrap: wrap;
//   gap: 50px; /* Adds spacing between sections */
// }

// .footer-section {
//   max-width: 700px; /* Increased size */
//   margin-bottom: 20px; /* Adds space between rows */
// }

// .footer-section h3 {
//   font-size: 20px;
//   margin-bottom: 15px;
//   font-weight: bold;
//   margin-bottom: 10px;
// }

// .footer-section p,
// .footer-section ul {
//   font-size: 16px;
//   margin: 15px 0;
//   list-style: none;
//   padding: 0;
  
// }

// .footer-section ul {
//   list-style: none; /* Remove default bullet points */
//   padding: 0;
// }

// .footer-section ul li {
//   position: relative;
//   padding-left: 25px; /* Space for the arrow */
//   color: white; /* Change text color to gray */
//   font-size: 16px;
//   margin-bottom: 15px;
// }

// .footer-section ul li::before {
//   content: "➤"; /* Unicode arrow character */
//   position: absolute;
//   left: 0;
//   color: white; /* Arrow color */
//   font-size: 18px;
// }


// .footer-note {
//   text-align: center;
//   font-size: 16px;
//   background-color: rgba(255, 255, 255, 0.1);
//   color: rgba(255, 255, 255, 0.7);
//   padding: 15px 0;
//   width: 100%;
//   white-space: nowrap; /* Prevents breaking */
//   overflow: hidden; /* Ensures text remains in line */
//   text-overflow: ellipsis; /* Adds "..." if text overflows */
// }

// .footer-note h3 {
//   flex-grow:1;
//   white-space: nowrap; /* Prevents text from breaking */
//   display: inline-block; /* Ensures it stays inline */
// }


// .social-icons {
//   display: flex;
//   gap: 15px; /* Space between icons */
// }

// .social-icons a {
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   width: 45px; /* Box size */
//   height: 45px;
//   border-radius: 10px; /* Rounded corners */
//   background-color: rgba(255, 255, 255, 0.2); /* Semi-transparent background */
//   color: white;
//   font-size: 22px; /* Icon size */
//   transition: background 0.3s ease, transform 0.2s ease;
// }

// .social-icons a:hover {
//   background-color: rgba(255, 255, 255, 0.3); /* Lighter background on hover */
//   transform: scale(1.1); /* Slight zoom effect */
// }


// .scroll-top {
//   position: fixed;
//   bottom: 20px;
//   right: 20px;
//   background: #4F46E5; /* Blue shade */
//   color: white;
//   border: none;
//   padding: 15px;
//   font-size: 20px;
//   font-weight: bold;
//   border-radius: 50%;
//   cursor: pointer;
//   width: 50px;
//   height: 50px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   transition: background 0.3s ease, transform 0.2s ease;
// }

// .scroll-top:hover {
//   background: #4338CA;
//   transform: scale(1.1);
// }


// .note-container {
//   display: flex;
//   align-items: center;
//   gap: 20px; /* Space between image and text */
// }

// .note-img {
//   width: 40px; /* Adjust size */
//   height: auto;
//   animation: float 2s ease-in-out infinite;
  
// }

// @keyframes float {
//   0% { transform: translateY(0px); }
//   50% { transform: translateY(-10px); }
//   100% { transform: translateY(0px); }
// }

// .note-text {
//   color: white; /* Change paragraph text color */
//   font-size: 14px;
// }




//   .scroll-top {
//           position: fixed;
//           bottom: 20px;
//           right: 20px;
//           background: linear-gradient(135deg, #00c6ff, #007bff);
//           color: white;
//           border: 2px solid white;
//           padding: 15px;
//           font-size: 20px;
//           font-weight: bold;
//           border-radius: 50%;
//           cursor: pointer;
//           box-shadow: 2px 2px 5px rgb(240, 240, 245);
//           transition: background 0.3s ease, transform 0.2s ease;
//           width: 50px;
//           height: 50px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .scroll-top:hover {
//           background: #007bff;
//           transform: scale(1.1);
//         }

//         `}
//       </style>

//       <nav className="navbar">
//       <div className="logo">
//          <img src={logo} alt="SkyScan Logo" className="logo-image" />
//           SkyScan
//       </div>
//         <ul>
//           <li><a href="#home-section">Home</a></li>
//           <li><Link to="/dashboard">About</Link></li>
//           <li><a href="#services-section">Services</a></li>
//           {/* <li><Link to="/contact">Contact</Link></li> */}
//           <li><a href="#contact-section">Contact</a></li>
//           <li><Link to="/">LogOut</Link></li>
//         </ul>
//       </nav>
      
//       <section className="hero" id="home-section">
//         <img src={droneImage} alt="Drone" className="drone-image1" />
//         <h1>Revolutionizing Traffic Monitoring with AI-Powered UAVs</h1>
//         <p>Traditional traffic monitoring systems lack innovation and autonomy. SkyScan changes that.</p>
//       </section>

//       {/* <button 
//   className="scroll-top" 
//   onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
// >
//   ⬆
// </button> */}


// {/* Enhancing UAV Monitoring for Smart Cities */}
//      <section className="innovation-section" id="services-section">
//       <div className="text-container">
//         <h2>SKYSCAN & SMART CITIES</h2>
//         <h3>Enhancing UAV Monitoring for Smart Cities</h3>
//         <p>
//           SkyScan is an innovative system leveraging lightweight AI models trained on diverse 
//           lighting and weather conditions to ensure precise and efficient real-time object detection. 
//           With exceptional speed and accuracy, SkyScan is revolutionizing surveillance and 
//           monitoring systems.
//         </p>

//         <ul class="features-list">
//   <li>
//     <span class="icon"><i class="fa-solid fa-clock"></i></span>
//     <div class="text">
//       <span class="label1">Real-Time:</span>
//       <span class="description">
//         SkyScan processes vast urban data streams instantly, enhancing safety.
//       </span>
//     </div>
//   </li>
//   <li>
//     <span class="icon"><i class="fa-solid fa-microchip"></i></span>
//     <div class="text">
//       <span class="label2">Adaptive AI:</span>
//       <span class="description">
//         Optimized for all weather and lighting conditions, ensuring continuous efficiency.
//       </span>
//     </div>
//   </li>
//   <li>
//     <span class="icon"><i class="fa-solid fa-shield-halved"></i></span>
//     <div class="text">
//       <span class="label3">Secure & Smart Cities:</span>
//       <span class="description">
//         A leap towards future-ready urban environments with autonomous safety solutions.
//       </span>
//     </div>
//   </li>
// </ul>


//         <p className="italic-text">
//           Join us in pioneering the future of intelligent, secure, and automated city landscapes with SkyScan.
//         </p>
//       </div>

//       <div className="drone-container">
//         <img src={droneImagesecond} alt="Drone" className="drone-image" />
//       </div>
//     </section>

      
//       <footer className="footer" id="contact-section">
//       <div className="footer-content">
//         {/* Section: About */}
//         <div className="footer-section">
//           <h3>SkyScan</h3>
//           <p>IST University, T-choke Islamabad</p>
//           <p><strong>Phone:</strong> +92 9139091</p>
//           <p><strong>Email:</strong> SkyScan@gmail.com</p>
//           <div className="social-icons">
//             <a href="#"><FontAwesomeIcon icon={faTwitter} /></a>
//             <a href="#"><FontAwesomeIcon icon={faFacebook} /></a>
//             <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
//             <a href="#"><FontAwesomeIcon icon={faSkype} /></a>
//             <a href="#"><FontAwesomeIcon icon={faLinkedin} /></a>
//           </div>
//         </div>

//         {/* Section: Our Users */}
//         <div className="footer-section">
//           <h3>Our Users</h3>
//           <ul>
//             <li>AI Researchers</li>
//             <li>UAV Developers</li>
//             <li>Traffic Analysts</li>
//             <li>Deep Learning Engineers</li>
//             <li>IST Students</li>
//           </ul>
//         </div>

//         {/* Section: IST Societies */}
//         <div className="footer-section">
//           <h3>IST Societies</h3>
//           <ul>
//             <li>AI Club</li>
//             <li>UAV Innovation Society</li>
//             <li>Autonomous Systems Group</li>
//             <li>Traffic Monitoring & Analysis Club</li>
//           </ul>
//         </div>

//         {/* Section: Note */}
// <div className="footer-section note-container">
//   {/*<img src={note} alt="Note Icon" className="note-img" />  */}
//   <h3>Our Note!</h3>
//   <p className="note-text">
//     Hope SkyScan helps cities be safe and secure by using AI, UAVs, and Traffic Monitoring advancements.
//   </p>
// </div>

//       </div>
//       <div className="footer-note">Designed by Lbk ^-^</div>
//     </footer>
//       <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>⬆</button>
//     </div>
//   );
// };

// export default HomePage;



import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import droneImage from "../images/drone2.png";
import logo from "../images/drone1.png"
import note from "../images/note.png"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTwitter, faFacebook, faInstagram, faSkype, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { color } from "framer-motion";
// import '@fortawesome/fontawesome-free/css/all.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';


const HomePage = () => {
  useEffect(() => {
    const handleScroll = () => {
      const drone = document.querySelector(".drone-image");
      if (drone) {
        let scrollY = window.scrollY;
        drone.style.transform = `translateY(${scrollY * 0.5}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="homepage">
      <style>
        {`
        body, html {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
          scroll-behavior: smooth;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #1e1e2f;
          padding: 15px 20px;
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
        }

        .navbar .logo {
          color: white;
          font-size: 24px;
          font-weight: bold;
        }

        .navbar ul {
          list-style: none;
          display: flex;
          gap: 20px;
        }

        .navbar ul li {
          display: inline;
        }

        .navbar ul li a {
          text-decoration: none;
          color: white;
          font-weight: bold;
        }
          .logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-image {
  width: 40px;  /* Adjust as needed */
  height: 40px; /* Make it a square */
  border-radius: 55%; /* Make it circular */
  border: 2px solid white; /* White border */
  object-fit: cover; /* Ensure it scales properly */
}


        .hero {
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          background: linear-gradient(to bottom, #2a2a3d, #1a1a2b);
          color: white;
          padding: 20px;
        }

        .hero h1 {
          font-size: 36px;
          margin-bottom: 10px;
        }

        .hero p {
          font-size: 18px;
          max-width: 600px;
        }

        .drone-image1 {
          width: 250px;
          animation: float 3s infinite ease-in-out;
        }
        .drone-image {
          width: 250px;
          animation: float 3s infinite ease-in-out;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }





        .innovation-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 50px;
  background-color: #f8f9fa; /* Light background */
  position: relative;
}


.features-list {
  list-style: none;
  padding: 0;
}

.features-list li {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 15px;
}

.icon {
  font-size: 16px;
  color: #333; /* Subtle black for elegance */
  padding: 5px;
  border-radius: 50%;
  background: #f0f0f0; /* Soft gray for a luxury effect */
  width: 30px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.text {
  display: flex;
  flex-direction: column;
}

.label {
  font-weight: bold;
  font-size: 18px;
  color: #111;
}

.description {
  color: #555;
  max-width: 600px; /* Proper width for readability */
  text-align: justify;
}




.text-container {
  max-width: 50%;
}

.text-container h2 {
  font-size: 2.5rem;
  font-weight: bold;
  color: #222;
}

.text-container h3 {
  font-size: 1.5rem;
  font-weight: bold;
  color: #444;
  margin-bottom: 15px;
}

.text-container p {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #555;
}

.text-container ul {
  list-style-type: none;
  padding: 0;
  margin-top: 10px;
}

.text-container ul li {
  font-size: 1.1rem;
  color: #444;
  margin: 10px 0;
  display: flex;
  align-items: flex-start;
}

.text-container ul li .icon {
  font-size: 1.3rem;
  margin-right: 10px;
}

.text-container ul li .label1 {
  font-weight: bold;
  min-width: 90px; /* Ensures alignment */
  display: inline-block;
  color: #222;
}
.text-container ul li .label2 {
  font-weight: bold;
  min-width: 100px; /* Ensures alignment */
  display: inline-block;
  color: #222;
}
.text-container ul li .label3 {
  font-weight: bold;
  min-width: 125px; /* Ensures alignment */
  display: inline-block;
  color: #222;
}

.text-container ul li .description1 {
  flex: 1; /* Ensures text stays aligned */
  color: #444;
  text-align: justify; /* Keeps text neat */
  margin-left: 0px;
}
.text-container ul li .description2 {
  flex: 1; /* Ensures text stays aligned */
  color: #444;
}  
 .text-container ul li .description3 {
  flex: 1; /* Ensures text stays aligned */
  color: #444;
} 


.text-container p.italic-text {
  font-size: 1rem;
  color: #777;
  font-style: italic;
  margin-top: 15px;
}

/* Drone Image Styling */
.drone-container {
  position: relative;
  width: 40%;
  max-width: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.drone-image {
  width: 100%;
  animation: float 3s ease-in-out infinite;
  position: relative;
  z-index: 2; /* Ensures drone appears above shadow */
}

/* Shadow beneath the drone */
.drone-container::after {
  content: "";
  position: absolute;
  bottom: -10px; /* Adjusts shadow position */
  width: 80%;
  height: 20px;
  background: rgba(0, 0, 0, 0.4); /* Dark gray shadow */
  border-radius: 50%;
  filter: blur(10px); /* Soft blur for a realistic effect */
  z-index: 1;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}



        .footer {
  background-color: #1e1e2f;
  color: white;
  padding: 50px 20px 10px; /* Reduced bottom padding */
  text-align: left;
}

.footer-content {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 50px; /* Adds spacing between sections */
}

.footer-section {
  max-width: 700px; /* Increased size */
  margin-bottom: 20px; /* Adds space between rows */
}

.footer-section h3 {
  font-size: 20px;
  margin-bottom: 15px;
  font-weight: bold;
  margin-bottom: 10px;
}

.footer-section p,
.footer-section ul {
  font-size: 16px;
  margin: 15px 0;
  list-style: none;
  padding: 0;
  
}

.footer-section ul {
  list-style: none; /* Remove default bullet points */
  padding: 0;
}

.footer-section ul li {
  position: relative;
  padding-left: 25px; /* Space for the arrow */
  color: gray; /* Change text color to gray */
  font-size: 16px;
  margin-bottom: 15px;
}

.footer-section ul li::before {
  content: "➤"; /* Unicode arrow character */
  position: absolute;
  left: 0;
  color: gray; /* Arrow color */
  font-size: 18px;
}


.footer-note {
  
  text-align: center;
  font-size: 16px;
  background-color: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
  padding: 15px 0;
  width: 100%;
  white-space: nowrap; /* Prevents breaking */
  overflow: hidden; /* Ensures text remains in line */
  text-overflow: ellipsis; /* Adds "..." if text overflows */
}

.footer-note h3 {
  flex-grow:1;
  white-space: nowrap; /* Prevents text from breaking */
  display: inline-block; /* Ensures it stays inline */
}


.social-icons {
  display: flex;
  gap: 15px; /* Space between icons */
}

.social-icons a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px; /* Box size */
  height: 45px;
  border-radius: 10px; /* Rounded corners */
  background-color: rgba(255, 255, 255, 0.2); /* Semi-transparent background */
  color: white;
  font-size: 22px; /* Icon size */
  transition: background 0.3s ease, transform 0.2s ease;
}

.social-icons a:hover {
  background-color: rgba(255, 255, 255, 0.3); /* Lighter background on hover */
  transform: scale(1.1); /* Slight zoom effect */
}


.scroll-top {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #4F46E5; /* Blue shade */
  color: white;
  border: none;
  padding: 15px;
  font-size: 20px;
  font-weight: bold;
  border-radius: 50%;
  cursor: pointer;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s ease, transform 0.2s ease;
}

.scroll-top:hover {
  background: #4338CA;
  transform: scale(1.1);
}


.note-container {
  display: flex;
  align-items: center;
  gap: 20px; /* Space between image and text */
}

.note-img {
  width: 40px; /* Adjust size */
  height: auto;
  animation: float 2s ease-in-out infinite;
  
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}

.note-text {
  color: gray; /* Change paragraph text color */
  font-size: 14px;
}




  .scroll-top {
   position: fixed;
   bottom: 20px;
   right: 20px;
   background: #1e1e2f; /* Dark brown shade */
   color: white;
   border: 2px solid white; /* White border */
   padding: 15px; /* Equal padding for a perfect circle */
   font-size: 20px;
   font-weight: bold;
   border-radius: 50%; /* Fully rounded */
   cursor: pointer;
   box-shadow: 2px 2px 5px rgb(240, 240, 245);
   transition: background 0.3s ease, transform 0.2s ease;
   width: 50px;
   height: 50px;
   display: flex;
   align-items: center;
   justify-content: center;
}

.scroll-top:hover {
   background: #161625; /* Slightly darker brown */
   transform: scale(1.1);
}

        `}
      </style>

      <nav className="navbar">
      <div className="logo">
         <img src={logo} alt="SkyScan Logo" className="logo-image" />
          SkyScan
      </div>
        <ul>
          <li><a href="#home-section">Home</a></li>
          <li><Link to="/dashboard">About</Link></li>
          <li><a href="#services-section">Services</a></li>
          {/* <li><Link to="/contact">Contact</Link></li> */}
          <li><a href="#contact-section">Contact</a></li>
          <li><Link to="/">Logout</Link></li>
        </ul>
      </nav>
      
      <section className="hero" id="home-section">
        <img src={droneImage} alt="Drone" className="drone-image1" />
        <h1>Revolutionizing Traffic Monitoring with AI-Powered UAVs</h1>
        <p>Traditional traffic monitoring systems lack innovation and autonomy. SkyScan changes that.</p>
      </section>

      {/* <button 
  className="scroll-top" 
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
>
  ⬆
</button> */}


{/* Enhancing UAV Monitoring for Smart Cities */}
     <section className="innovation-section" id="services-section">
      <div className="text-container">
        <h2>SKYSCAN & SMART CITIES</h2>
        <h3>Enhancing UAV Monitoring for Smart Cities</h3>
        <p>
          SkyScan is an innovative system leveraging lightweight AI models trained on diverse 
          lighting and weather conditions to ensure precise and efficient real-time object detection. 
          With exceptional speed and accuracy, SkyScan is revolutionizing surveillance and 
          monitoring systems.
        </p>

        <ul class="features-list">
  <li>
    <span class="icon"><i class="fa-solid fa-clock"></i></span>
    <div class="text">
      <span class="label1">Real-Time:</span>
      <span class="description">
        SkyScan processes vast urban data streams instantly, enhancing safety.
      </span>
    </div>
  </li>
  <li>
    <span class="icon"><i class="fa-solid fa-microchip"></i></span>
    <div class="text">
      <span class="label2">Adaptive AI:</span>
      <span class="description">
        Optimized for all weather and lighting conditions, ensuring continuous efficiency.
      </span>
    </div>
  </li>
  <li>
    <span class="icon"><i class="fa-solid fa-shield-halved"></i></span>
    <div class="text">
      <span class="label3">Secure & Smart Cities:</span>
      <span class="description">
        A leap towards future-ready urban environments with autonomous safety solutions.
      </span>
    </div>
  </li>
</ul>


        <p className="italic-text">
          Join us in pioneering the future of intelligent, secure, and automated city landscapes with SkyScan.
        </p>
      </div>

      <div className="drone-container">
        <img src={droneImage} alt="Drone" className="drone-image" />
      </div>
    </section>

      
      <footer className="footer" id="contact-section">
      <div className="footer-content">
        {/* Section: About */}
        <div className="footer-section">
          <h3>SkyScan</h3>
          <p>IST University, T-choke Islamabad</p>
          <p><strong>Phone:</strong> +92 9139091</p>
          <p><strong>Email:</strong> SkyScan@gmail.com</p>
          <div className="social-icons">
            <a href="#"><FontAwesomeIcon icon={faTwitter} /></a>
            <a href="#"><FontAwesomeIcon icon={faFacebook} /></a>
            <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
            <a href="#"><FontAwesomeIcon icon={faSkype} /></a>
            <a href="#"><FontAwesomeIcon icon={faLinkedin} /></a>
          </div>
        </div>

        {/* Section: Our Users */}
        <div className="footer-section">
          <h3>Our Users</h3>
          <ul>
            <li>AI Researchers</li>
            <li>UAV Developers</li>
            <li>Traffic Analysts</li>
            <li>Deep Learning Engineers</li>
            <li>IST Students</li>
          </ul>
        </div>

        {/* Section: IST Societies */}
        <div className="footer-section">
          <h3>IST Societies</h3>
          <ul>
            <li>AI Club</li>
            <li>UAV Innovation Society</li>
            <li>Autonomous Systems Group</li>
            <li>Traffic Monitoring & Analysis Club</li>
          </ul>
        </div>

        {/* Section: Note */}
<div className="footer-section note-container">
  {/*<img src={note} alt="Note Icon" className="note-img" />  */}
  <h3>Our Note!</h3>
  <p className="note-text">
    Hope SkyScan helps cities be safe and secure by using AI, UAVs, and Traffic Monitoring advancements.
  </p>
</div>

      </div>
      <div className="footer-note">Designed by Lbk ^-^</div>
    </footer>
      <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>⬆</button>
    </div>
  );
};

export default HomePage;
