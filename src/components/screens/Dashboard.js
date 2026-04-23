// // // // // // // import React, { useState, useEffect } from "react";
// // // // // // // import { UploadCloud } from "lucide-react";
// // // // // // // import { Bar, Pie, Line , Scatter} from "react-chartjs-2";
// // // // // // // import "chart.js/auto";
// // // // // // // import GaugeChart from "react-gauge-chart";
// // // // // // // import {Link} from "react-router-dom";
// // // // // // // import logo from "../images/drone1.png";
// // // // // // // import img1 from "../images/img1.png";
// // // // // // // import img2 from "../images/img2.png";
// // // // // // // import img3 from "../images/img3.png";
// // // // // // // import img4 from "../images/optimized_output.png"

// // // // // // // const Dashboard = () => {
// // // // // // //   const [inputFile, setInputFile] = useState(null);
// // // // // // //   const [outputFile, setOutputFile] = useState(null);
// // // // // // //   const [optimizedoutputFile, setOptimizedOutputFile] = useState(null);
// // // // // // //   const [densityFile, setDensityFile] = useState(null);
// // // // // // //   const [webcamStatus, setWebcamStatus] = useState(""); // For showing status message
// // // // // // //   const [time, setTime] = useState(new Date());
// // // // // // //   const [vehicleCount, setVehicleCount] = useState(0);
// // // // // // //   const [fps, setFps] = useState(0);
  

  

// // // // // // //   const [showGraph, setShowGraph] = useState(false);
// // // // // // //   // const [lineChartData, setLineChartData] = useState({ labels: [], datasets: [] });
// // // // // // //   const [lineChartData, setLineChartData] = useState({labels: [],datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)" }],});
// // // // // // //   // const [scatterChartData, setScatterChartData] = useState({ labels: [], datasets: [] });
// // // // // // //   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({labels: ["Low", "Medium", "High"],datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue" }],});
// // // // // // //   // const [barChartData, setBarChartData] = useState({ labels: [], datasets: [] });
// // // // // // //   const [barChartData, setBarChartData] = useState({labels: ["Low", "Medium", "High"],datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }],});
// // // // // // //   // const [scatterCongestionChartData, setScatterCongestionChartData] = useState({ labels: [], datasets: [] });
// // // // // // //   const [scatterCongestionChartData, setScatterCongestionChartData ] = useState({labels: ["Low", "Medium", "High"],datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue" }],});
// // // // // // //   // const [pieChartData, setPieChartData] = useState({labels: [],datasets: [{ data: [], backgroundColor: [] }],});
// // // // // // //   const [pieChartData, setPieChartData] = useState({labels: ["Low", "Medium", "High"],datasets: [{ data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }],});
  

// // // // // // //   useEffect(() => {
// // // // // // //     const timer = setInterval(() => setTime(new Date()), 1000);
// // // // // // //     return () => clearInterval(timer);
// // // // // // //   }, []);

// // // // // // //   const handleFileUpload = async (event) => {
// // // // // // //     const file = event.target.files[0];
// // // // // // //     if (file) {
// // // // // // //       const formData = new FormData();
// // // // // // //       formData.append("file", file);
// // // // // // //       try {
// // // // // // //         const response = await fetch("http://127.0.0.1:8000/predict/", {
// // // // // // //             method: "POST",
// // // // // // //             body: formData,
// // // // // // //         });

// // // // // // //         if (!response.ok) {
// // // // // // //             throw new Error(`HTTP error! Status: ${response.status}`);
// // // // // // //         }

// // // // // // //         // ✅ Ensure the response is a blob (image)
// // // // // // //         const blob = await response.blob();

// // // // // // //         // ✅ Create a URL for the image and update state
// // // // // // //         const imageUrl = URL.createObjectURL(blob);

// // // // // // //         setInputFile(URL.createObjectURL(file));
// // // // // // //         setOutputFile(imageUrl);
// // // // // // //         setOptimizedOutputFile(img4);
// // // // // // //         setDensityFile(img2);
// // // // // // //         setVehicleCount(64);
// // // // // // //         setFps(56.5);
// // // // // // //         setShowGraph(true);

// // // // // // //         setPieChartData({
// // // // // // //           labels: ["Pedestrian", "Car", "Motor", "Bicycle"],
// // // // // // //           datasets: [
// // // // // // //             {
// // // // // // //               data: [61, 1, 1, 1],
// // // // // // //               backgroundColor: ["gray", "blue", "green", "black"],
// // // // // // //             },
// // // // // // //           ],
// // // // // // //         });

// // // // // // //         setLineChartData({
// // // // // // //           labels: ["12PM", "1PM", "2PM", "3PM"],
// // // // // // //           datasets: [
// // // // // // //             {
// // // // // // //               label: "Vehicle Count",
// // // // // // //               data: [20, 45, 30, 50],
// // // // // // //               backgroundColor: "blue",
// // // // // // //               borderColor: "blue",
// // // // // // //             },
// // // // // // //           ],
// // // // // // //         });

// // // // // // //         setScatterFlowDotsChartData({
// // // // // // //           labels: ["12PM", "1PM", "2PM", "3PM"],
// // // // // // //           datasets: [
// // // // // // //             {
// // // // // // //               label: "Vehicle Flow Dots",
// // // // // // //               data: [
// // // // // // //                 { x: 0, y: 20 },
// // // // // // //                 { x: 0.1, y: 22 },
// // // // // // //                 { x: -0.1, y: 19 },
// // // // // // //                 { x: 0.2, y: 21 },
// // // // // // //                 { x: 3, y: 50 },
// // // // // // //                 { x: 3.1, y: 52 },
// // // // // // //                 { x: 2.9, y: 48 },
// // // // // // //                 { x: 3.2, y: 51 },
// // // // // // //               ],
// // // // // // //               backgroundColor: "red",
// // // // // // //             },
// // // // // // //           ],
// // // // // // //         });

// // // // // // //         setBarChartData({
// // // // // // //           labels: ["Low", "Medium", "High"],
// // // // // // //           datasets: [
// // // // // // //             {
// // // // // // //               label: "Congestion",
// // // // // // //               data: [40, 35, 25],
// // // // // // //               backgroundColor: ["green", "yellow", "red"],
// // // // // // //             },
// // // // // // //           ],
// // // // // // //         });

// // // // // // //         setScatterCongestionChartData({
// // // // // // //           labels: ["Low", "Medium", "High"],
// // // // // // //           datasets: [
// // // // // // //             {
// // // // // // //               label: "Congestion Dots",
// // // // // // //               data: [
// // // // // // //                 { x: 1, y: 40 },
// // // // // // //                 { x: 1, y: 30 },
// // // // // // //                 { x: 1.1, y: 40 },
// // // // // // //                 { x: 0.9, y: 38 },
// // // // // // //                 { x: 1.2, y: 29 },
// // // // // // //                 { x: 0.8, y: 37 },
// // // // // // //                 { x: 2, y: 35 },
// // // // // // //                 { x: 2, y: 32 },
// // // // // // //                 { x: 2.1, y: 36 },
// // // // // // //                 { x: 1.9, y: 34 },
// // // // // // //                 { x: 2.2, y: 33 },
// // // // // // //                 { x: 1.8, y: 31 },
// // // // // // //                 { x: 3, y: 25 },
// // // // // // //                 { x: 3, y: 22 },
// // // // // // //                 { x: 3.1, y: 27 },
// // // // // // //                 { x: 2.9, y: 24 },
// // // // // // //                 { x: 3.2, y: 21 },
// // // // // // //                 { x: 2.8, y: 26 },
// // // // // // //               ],
// // // // // // //               backgroundColor: "blue",
// // // // // // //             },
// // // // // // //           ],
// // // // // // //         });

// // // // // // //       } catch (error) {
// // // // // // //         console.error("File processing error:", error);
// // // // // // //       }
  

// // // // // // //     } else {
// // // // // // //       setInputFile(null);
// // // // // // //       setOutputFile(null);
// // // // // // //       optimizedoutputFile(null);
// // // // // // //       setDensityFile(null);
// // // // // // //       setVehicleCount(0);
// // // // // // //       setFps(0);
// // // // // // //       setShowGraph(false);
// // // // // // //       setPieChartData({
// // // // // // //         labels: [],
// // // // // // //         datasets: [{ data: [], backgroundColor: [] }],
// // // // // // //       });
// // // // // // //       setLineChartData({ labels: [], datasets: [] });
// // // // // // //       setScatterFlowDotsChartData({ labels: [], datasets: [] });
// // // // // // //       setBarChartData({ labels: [], datasets: [] });
// // // // // // //       setScatterCongestionChartData({ labels: [], datasets: [] });
// // // // // // //     }
// // // // // // //   };


// // // // // // //   const handleStartWebcam = async () => {
// // // // // // //   try {
// // // // // // //     const response = await fetch("http://127.0.0.1:8000/webcam/");
// // // // // // //     if (!response.ok) throw new Error("Failed to start webcam");

// // // // // // //     const data = await response.json();
// // // // // // //     setWebcamStatus(data.message || "Webcam detection started.");
// // // // // // //   } catch (error) {
// // // // // // //     console.error("Webcam start error:", error);
// // // // // // //     setWebcamStatus("Failed to start webcam detection.");
// // // // // // //   }
// // // // // // // };

  
  
  
  
// // // // // // //   return (
// // // // // // //     <div style={styles.dashboardContainer}>

// // // // // // //       <nav style={styles.navbar}>
// // // // // // //         <div style={styles.logo}>
// // // // // // //           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
// // // // // // //           SkyScan
// // // // // // //         </div>
// // // // // // //         <ul style={styles.navList}>
// // // // // // //           <li><a href="/home" style={styles.navLink}>Home</a></li>
// // // // // // //           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
// // // // // // //           <li><a href="/home" style={styles.navLink}>Services</a></li>
// // // // // // //           <li><a href="/home" style={styles.navLink}>Contact</a></li>
// // // // // // //           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
// // // // // // //         </ul>
// // // // // // //       </nav>
      
// // // // // // //       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>
      
// // // // // // //       <div style={styles.timeBox}>
// // // // // // //         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
// // // // // // //         <p style={styles.dateText}>{time.toDateString()}</p>
// // // // // // //       </div>

// // // // // // //       <div style={styles.dashboardGrid}>


// // // // // // //         <div style={{ ...styles.card, ...styles.uploadSection }}>
// // // // // // //           <UploadCloud size={48} style={styles.uploadIcon} />
// // // // // // //           {/* Hidden file input */}
// // // // // // //           <input
// // // // // // //           type="file"
// // // // // // //           accept="image/*,video/*"
// // // // // // //           onChange={handleFileUpload}
// // // // // // //           style={styles.fileInput}
// // // // // // //           id="fileInput"
// // // // // // //         />

// // // // // // //         {/* Styled Upload Label */}
// // // // // // //         <label htmlFor="fileInput" style={styles.uploadLabel}>
// // // // // // //           Upload Image/Video
// // // // // // //         </label>

// // // // // // //         {/* Styled Webcam Button */}
// // // // // // //         <button
// // // // // // //            onClick={handleStartWebcam}
// // // // // // //     style={{
// // // // // // //       ...styles.uploadLabel,
// // // // // // //       border: "none",
// // // // // // //       backgroundColor: "#00a8cc",
// // // // // // //       color: "white",
// // // // // // //       marginTop: "10px",
// // // // // // //       textAlign: "center",
// // // // // // //       // fontWeight: "bold" ,
// // // // // // //     }}
// // // // // // //         >
// // // // // // //           Start Webcam Detection
// // // // // // //         </button>

// // // // // // //         {/* Status Display */}
// // // // // // //         {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}></p>}
// // // // // // //       </div>





// // // // // // //         <div style={styles.card}>
// // // // // // //           <h2 style={styles.cardTitle}>Input</h2>
// // // // // // //           {/* {inputFile && <img src={inputFile} alt="Input" />} */}
// // // // // // //           {inputFile ? <img src={inputFile} alt="Input" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No input uploaded</p>}
// // // // // // //         </div>

// // // // // // //         <div style={styles.card}>
// // // // // // //           <h2 style={styles.cardTitle}>Output</h2>
// // // // // // //           {/* {outputFile && <img src={outputFile} alt="Output"  style={styles.mediaPreview}/>} */}
// // // // // // //           {outputFile ? <img src={outputFile} alt="Output" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No output generated</p>}
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       <div style={styles.dashboardGrid}>
// // // // // // //         <div style={styles.card}>
// // // // // // //           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
// // // // // // //           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
// // // // // // //           <p style={styles.fpsText}>FPS: {fps}</p>

// // // // // // //           <GaugeChart id="fps-gauge" 
// // // // // // //             nrOfLevels={30} 
// // // // // // //             percent={fps / 100} 
// // // // // // //             colors={["#ff0000", "#ffa500", "#00ff00"]} 
// // // // // // //             arcWidth={0.3} 
// // // // // // //             textColor="white" 
// // // // // // //             animate={false} 
// // // // // // //             needleColor="#ffffff"
// // // // // // //             needleBaseColor="#ffffff"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //         <div style={styles.card}>
// // // // // // //           <h2 style={styles.cardTitle}>Density Map</h2>
// // // // // // //           {densityFile ? <img src={densityFile} alt="Density Map" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No data</p>}
// // // // // // //         </div>
// // // // // // //         <div style={styles.card}>
// // // // // // //         <h2 style={styles.cardTitle}>Optimized Output</h2>
// // // // // // //            {outputFile ? <img src={img4} alt="Optimized Output" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No output generated</p>}
// // // // // // //            </div>
// // // // // // //       </div>

// // // // // // //       <div style={styles.dashboardGrid}>
// // // // // // //         <div style={styles.card}>
// // // // // // //           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
// // // // // // //           {/* <Line data={{ labels: ["12PM", "1PM", "2PM", "3PM"], datasets: [{ label: "Vehicle Count", data: [20, 45, 30, 50], backgroundColor: "blue", borderColor: "blue" }] }} /> */}
// // // // // // //           {lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (
// // // // // // //           <p style={{ color: "gray" }}>No data available</p>)}

// // // // // // //           {/* <Scatter data={{ labels: ["12PM", "1PM", "2PM", "3PM"], datasets: [{ label: "Vehicle Flow Dots", data: [
// // // // // // //             {x: 0, y: 20}, {x: 0.1, y: 22}, {x: -0.1, y: 19}, {x: 0.2, y: 21},
// // // // // // //             {x: 0.4, y: 20}, {x: 1.5, y: 40}, {x: 2.5, y: 37}, {x: 3.6, y: 21}, {x: 0.6, y: 35},
// // // // // // //             {x: 0.8, y: 40}, {x: 1.9, y: 35}, {x: 2.8, y: 43}, {x: 3.9, y: 41},
// // // // // // //             {x: 1, y: 45}, {x: 1.1, y: 47}, {x: 0.9, y: 44}, {x: 1.2, y: 46},
// // // // // // //             {x: 2, y: 30}, {x: 2.1, y: 32}, {x: 1.9, y: 29}, {x: 2.2, y: 31},
// // // // // // //             {x: 3, y: 50}, {x: 3.1, y: 52}, {x: 2.9, y: 48}, {x: 3.2, y: 51}
// // // // // // //           ], backgroundColor: "red" }] }} /> */}
// // // // // // //           {scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (
// // // // // // //           <p style={{ color: "gray" }}>No data available</p>)}


// // // // // // //         </div>
// // // // // // //         <div style={styles.card}>
// // // // // // //           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
// // // // // // //           <div style={{ width: "340px", height: "340px" }}>

// // // // // // //           {pieChartData.labels.length > 0 ? (
// // // // // // //           <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />) : (
// // // // // // //           <p style={{ color: "gray" }}>No data available</p>)}
// // // // // // //           {/* <Pie data={{ labels: ["Pedestrian", "Bicycle", "Car", "Van", "Truck", "Tricycle", "Awning-Tricycle", "Bus", "Motor"], datasets: [{ data: [10, 8, 25, 5, 11, 2, 1, 5, 2], backgroundColor: ["gray", "purple", "blue", "red", "orange", "yellow", "cyan", "pink", "green"] }] }} options={{ 
// // // // // // //           maintainAspectRatio: false, responsive: true , layout: { padding: 10 }  // Adds space around the chart
// // // // // // //            }} />  */}
// // // // // // //           </div>
// // // // // // //           </div>
// // // // // // //         <div style={styles.card}>
// // // // // // //         <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
// // // // // // //           {/* <Bar data={{ labels: ["Low", "Medium", "High"], datasets: [{ label: "Congestion", data: [40, 35, 25], backgroundColor: ["green", "yellow", "red"] }] }} /> */}
// // // // // // //           {barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}

// // // // // // //           {scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (
// // // // // // //           <p style={{ color: "gray" }}>No data available</p>)}

// // // // // // //           {/* <Scatter data={{ labels: ["Low", "Medium", "High"], datasets: [{ label: "Congestion Dots", data: [
// // // // // // //             {x: 1, y: 40}, {x: 1, y: 30}, {x: 1.1, y: 40}, {x: 0.9, y: 38}, {x: 1.2, y: 29}, {x: 0.8, y: 37},
// // // // // // //             {x: 2, y: 35}, {x: 2, y: 32}, {x: 2.1, y: 36}, {x: 1.9, y: 34}, {x: 2.2, y: 33}, {x: 1.8, y: 31},
// // // // // // //             {x: 3, y: 25}, {x: 3, y: 22}, {x: 3.1, y: 27}, {x: 2.9, y: 24}, {x: 3.2, y: 21}, {x: 2.8, y: 26}
// // // // // // //           ], backgroundColor: "blue" }] }} /> */}
// // // // // // //           </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // const styles = {
// // // // // // //   navbar: {
// // // // // // //     display: "flex",
// // // // // // //     justifyContent: "flex-start", // Align items to the left
// // // // // // //     // justifyContent: "space-between",
// // // // // // //     alignItems: "center",
// // // // // // //     backgroundColor: "#1e1e2f",
// // // // // // //     padding: "15px 20px",
// // // // // // //     position: "fixed",
// // // // // // //     width: "110%", // Adjust width
// // // // // // //     left: 0, // Align to the left
// // // // // // //     top: 0,
// // // // // // //     zIndex: 1000,
// // // // // // //     borderTopLeftRadius: "10px", // Ensure smooth left corner
    
// // // // // // //   },

// // // // // // //   logo: {
// // // // // // //     display: "flex",
// // // // // // //     alignItems: "center",
// // // // // // //     gap: "10px",
// // // // // // //     color: "white",
// // // // // // //     fontSize: "24px",
// // // // // // //     fontWeight: "bold",
// // // // // // //     marginRight: "auto", // Pushes nav-list to the right
// // // // // // //   },

// // // // // // //   logoImage: {
// // // // // // //     width: "40px",
// // // // // // //     height: "40px",
// // // // // // //     borderRadius: "50%",
// // // // // // //     border: "2px solid white",
// // // // // // //     objectFit: "cover",
// // // // // // //   },

// // // // // // //   navList: {
// // // // // // //     listStyle: "none",
// // // // // // //     display: "flex",
// // // // // // //     gap: "20px",
// // // // // // //     marginRight: "125px",
// // // // // // //   },

// // // // // // //   navItem: {
// // // // // // //     display: "inline",
// // // // // // //   },

// // // // // // //   navLink: {
// // // // // // //     textDecoration: "none",
// // // // // // //     color: "white",
// // // // // // //     fontWeight: "bold",
// // // // // // //     gap: "30px", // Increased gap between nav items
// // // // // // //   },

// // // // // // //   dashboardContainer: {
// // // // // // //     minHeight: "100vh",
// // // // // // //     backgroundColor: "#1a1a2e",
// // // // // // //     color: "white",
// // // // // // //     padding: "20px",
// // // // // // //     marginTop: "70px",
// // // // // // //   },

// // // // // // //   dashboardTitle: {
// // // // // // //     textAlign: "center",
// // // // // // //     fontSize: "24px",
// // // // // // //     fontWeight: "bold",
// // // // // // //     marginBottom: "20px",
// // // // // // //   },

// // // // // // //   timeBox: {
// // // // // // //     textAlign: "center",
// // // // // // //     backgroundColor: "#16213e",
// // // // // // //     padding: "20px",
// // // // // // //     borderRadius: "10px",
// // // // // // //     marginBottom: "20px",
// // // // // // //   },

// // // // // // //   timeText: {
// // // // // // //     fontSize: "32px",
// // // // // // //     fontWeight: "bold",
// // // // // // //     color: "#00a8cc",
// // // // // // //   },

// // // // // // //   dateText: {
// // // // // // //     fontSize: "18px",
// // // // // // //     color: "#d1d1d1",
// // // // // // //   },

// // // // // // //   dashboardGrid: {
// // // // // // //     display: "grid",
// // // // // // //     gridTemplateColumns: "repeat(3, 1fr)",
// // // // // // //     gap: "20px",
// // // // // // //     marginBottom: "20px",
// // // // // // //   },

// // // // // // //   card: {
// // // // // // //     backgroundColor: "#16213e",
// // // // // // //     padding: "20px",
// // // // // // //     borderRadius: "10px",
// // // // // // //     textAlign: "center",
// // // // // // //   },

// // // // // // //   cardTitle: {
// // // // // // //     fontSize: "18px",
// // // // // // //     fontWeight: "bold",
// // // // // // //     marginBottom: "10px",
// // // // // // //   },

// // // // // // //   uploadSection: {
// // // // // // //     display: "flex",
// // // // // // //     flexDirection: "column",
// // // // // // //     alignItems: "center",
// // // // // // //     justifyContent: "center",
// // // // // // //   },

// // // // // // //   uploadIcon: {
// // // // // // //     color: "#00a8cc",
// // // // // // //     marginBottom: "10px",
// // // // // // //   },

// // // // // // //   uploadLabel: {
// // // // // // //     backgroundColor: "#00a8cc",
// // // // // // //     padding: "10px",
// // // // // // //     borderRadius: "5px",
// // // // // // //     cursor: "pointer",
// // // // // // //   },

// // // // // // //   fileInput: {
// // // // // // //     display: "none",
// // // // // // //   },

// // // // // // //   mediaPreview: {
// // // // // // //     width: "100%",
// // // // // // //     borderRadius: "10px",
// // // // // // //   },

// // // // // // //   placeholderText: {
// // // // // // //     color: "gray",
// // // // // // //   },

// // // // // // //   vehicleCount: {
// // // // // // //     fontSize: "24px",
// // // // // // //     fontWeight: "bold",
// // // // // // //     color: "#00a8cc",
// // // // // // //   },

// // // // // // //   fpsText: {
// // // // // // //     fontSize: "18px",
// // // // // // //     fontWeight: "bold",
// // // // // // //     color: "#ffcd56",
// // // // // // //   },
// // // // // // // };
// // // // // // // export default Dashboard;



// // // // // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // // // // import { UploadCloud } from "lucide-react";
// // // // // // import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
// // // // // // import "chart.js/auto";
// // // // // // import GaugeChart from "react-gauge-chart";
// // // // // // import { Link } from "react-router-dom";
// // // // // // import logo from "../images/drone1.png";

// // // // // // const Dashboard = () => {
// // // // // //   const [inputFile, setInputFile] = useState(null); // For uploaded file preview
// // // // // //   const [outputFile, setOutputFile] = useState(null); // For processed output image
// // // // // //   const [webcamInputUrl, setWebcamInputUrl] = useState(null); // New state for raw webcam input stream
// // // // // //   const [optimizedOutputFile, setOptimizedOutputFile] = useState(null);
// // // // // //   const [densityFile, setDensityFile] = useState(null);
// // // // // //   const [webcamStatus, setWebcamStatus] = useState("");
// // // // // //   const [time, setTime] = useState(new Date());
// // // // // //   const [vehicleCount, setVehicleCount] = useState(0);
// // // // // //   const [fps, setFps] = useState(0);

// // // // // //   const [showGraph, setShowGraph] = useState(false);
// // // // // //   const [lineChartData, setLineChartData] = useState({
// // // // // //     labels: [],
// // // // // //     datasets: [
// // // // // //       {
// // // // // //         label: "Traffic Flow",
// // // // // //         data: [],
// // // // // //         borderColor: "blue",
// // // // // //         backgroundColor: "rgba(0, 0, 255, 0.1)",
// // // // // //         tension: 0.4, // Add some curve
// // // // // //       },
// // // // // //     ],
// // // // // //   });
// // // // // //   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
// // // // // //     labels: [],
// // // // // //     datasets: [
// // // // // //       {
// // // // // //         label: "Congestion Dots",
// // // // // //         data: [],
// // // // // //         backgroundColor: "red", // Changed to red for scatter flow dots
// // // // // //         pointRadius: 5,
// // // // // //       },
// // // // // //     ],
// // // // // //   });
// // // // // //   const [barChartData, setBarChartData] = useState({
// // // // // //     labels: ["Low", "Medium", "High"],
// // // // // //     datasets: [
// // // // // //       {
// // // // // //         label: "Traffic Levels",
// // // // // //         data: [0, 0, 0],
// // // // // //         backgroundColor: ["green", "yellow", "red"],
// // // // // //       },
// // // // // //     ],
// // // // // //   });
// // // // // //   const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
// // // // // //     labels: [],
// // // // // //     datasets: [
// // // // // //       {
// // // // // //         label: "Congestion Dots",
// // // // // //         data: [],
// // // // // //         backgroundColor: "blue",
// // // // // //         pointRadius: 5,
// // // // // //       },
// // // // // //     ],
// // // // // //   });
// // // // // //   const [pieChartData, setPieChartData] = useState({
// // // // // //     labels: [],
// // // // // //     datasets: [{ data: [], backgroundColor: [] }],
// // // // // //   });

// // // // // //   const webcamPollingIntervalRef = useRef(null); // Ref to hold the interval ID

// // // // // //   useEffect(() => {
// // // // // //     const timer = setInterval(() => setTime(new Date()), 1000);
// // // // // //     return () => clearInterval(timer);
// // // // // //   }, []);

// // // // // //   // Function to update chart data based on backend response
// // // // // //   const updateChartData = useCallback((data) => {
// // // // // //     const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

// // // // // //     setVehicleCount(vehicle_count);
// // // // // //     setFps(fps);

// // // // // //     // Pie Chart Data (Vehicle Type Distribution)
// // // // // //     const pieLabels = Object.keys(vehicle_types);
// // // // // //     const pieCounts = Object.values(vehicle_types);
// // // // // //     const pieColors = pieLabels.map((_, i) =>
// // // // // //       `hsl(${i * 60 + 30}, 70%, 50%)`
// // // // // //     ); // Dynamic colors with offset
// // // // // //     setPieChartData({
// // // // // //       labels: pieLabels,
// // // // // //       datasets: [
// // // // // //         {
// // // // // //           data: pieCounts,
// // // // // //           backgroundColor: pieColors,
// // // // // //           borderColor: "rgba(255, 255, 255, 0.8)", // White border
// // // // // //           borderWidth: 1,
// // // // // //         },
// // // // // //       ],
// // // // // //     });

// // // // // //     // Line Chart Data (Traffic Flow Over Time)
// // // // // //     // Accumulate data for line chart
// // // // // //     setLineChartData(prevData => {
// // // // // //         const newTrafficFlowData = traffic_flow_data[traffic_flow_data.length - 1]; // Get the latest point
// // // // // //         if (!newTrafficFlowData) return prevData; // No new data

// // // // // //         const maxPoints = 15; // Keep last 15 points
// // // // // //         const newLabels = [...prevData.labels, newTrafficFlowData.time].slice(-maxPoints);
// // // // // //         const newData = [...prevData.datasets[0].data, newTrafficFlowData.count].slice(-maxPoints);

// // // // // //         return {
// // // // // //             labels: newLabels,
// // // // // //             datasets: [{ ...prevData.datasets[0], data: newData }],
// // // // // //         };
// // // // // //     });

// // // // // //     // Scatter Flow Dots Chart Data
// // // // // //     setScatterFlowDotsChartData(prevData => {
// // // // // //         const newTrafficFlowData = traffic_flow_data[traffic_flow_data.length - 1]; // Get the latest point
// // // // // //         if (!newTrafficFlowData) return prevData;

// // // // // //         const maxPoints = 20; // Keep last 20 points for scatter
// // // // // //         const newPoint = { x: prevData.datasets[0].data.length, y: newTrafficFlowData.count }; // Simple index for X
// // // // // //         const combinedData = [...prevData.datasets[0].data, newPoint].slice(-maxPoints);

// // // // // //         return {
// // // // // //             ...prevData,
// // // // // //             datasets: [{ ...prevData.datasets[0], data: combinedData }],
// // // // // //         };
// // // // // //     });

// // // // // //     // Bar Chart Data (Traffic Congestion Levels)
// // // // // //     // For bar chart, we want to show the distribution based on recent activity, not just accumulate sums
// // // // // //     // Let's re-calculate based on the `congestion_data` history received
// // // // // //     const lowCount = congestion_data.filter(item => item.level === "Low").length;
// // // // // //     const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
// // // // // //     const highCount = congestion_data.filter(item => item.level === "High").length;
    
// // // // // //     setBarChartData(prevData => ({
// // // // // //         ...prevData,
// // // // // //         datasets: [{
// // // // // //             ...prevData.datasets[0],
// // // // // //             data: [lowCount, mediumCount, highCount] // Update directly based on history
// // // // // //         }]
// // // // // //     }));

// // // // // //     // Scatter Congestion Chart Data
// // // // // //     setScatterCongestionChartData(prevData => {
// // // // // //         const newCongestionDataPoint = congestion_data[congestion_data.length - 1]; // Get the latest point
// // // // // //         if (!newCongestionDataPoint) return prevData;

// // // // // //         const maxPoints = 30;
// // // // // //         let xValue;
// // // // // //         if (newCongestionDataPoint.level === "Low") xValue = 1;
// // // // // //         else if (newCongestionDataPoint.level === "Medium") xValue = 2;
// // // // // //         else xValue = 3;

// // // // // //         const newPoint = { x: xValue + (Math.random() - 0.5) * 0.5, y: newCongestionDataPoint.count + (Math.random() - 0.5) * 5 }; // Add jitter
// // // // // //         const combinedData = [...prevData.datasets[0].data, newPoint].slice(-maxPoints);

// // // // // //         return {
// // // // // //             ...prevData,
// // // // // //             datasets: [{ ...prevData.datasets[0], data: combinedData }],
// // // // // //         };
// // // // // //     });

// // // // // //     setShowGraph(true);
// // // // // //   }, []);

// // // // // //   const handleFileUpload = async (event) => {
// // // // // //     // Clear webcam stream if active
// // // // // //     if (webcamPollingIntervalRef.current) {
// // // // // //         clearInterval(webcamPollingIntervalRef.current);
// // // // // //         webcamPollingIntervalRef.current = null;
// // // // // //     }
// // // // // //     setWebcamInputUrl(null); // Stop displaying webcam input

// // // // // //     const file = event.target.files[0];
// // // // // //     if (file) {
// // // // // //       const formData = new FormData();
// // // // // //       formData.append("file", file);
// // // // // //       try {
// // // // // //         const response = await fetch("http://127.0.0.1:8000/predict/", {
// // // // // //           method: "POST",
// // // // // //           body: formData,
// // // // // //         });

// // // // // //         if (!response.ok) {
// // // // // //           throw new Error(`HTTP error! Status: ${response.status}`);
// // // // // //         }

// // // // // //         const data = await response.json();
        
// // // // // //         // Fetch the image separately
// // // // // //         const imageUrlResponse = await fetch(
// // // // // //           `http://127.0.0.1:8000/get_output_image/?path=${data.output_image_path}`
// // // // // //         );
// // // // // //         if (!imageUrlResponse.ok) {
// // // // // //           throw new Error(`Failed to fetch image: ${imageUrlResponse.status}`);
// // // // // //         }
// // // // // //         const imageBlob = await imageUrlResponse.blob();
// // // // // //         const imageUrl = URL.createObjectURL(imageBlob);

// // // // // //         setInputFile(URL.createObjectURL(file)); // Display uploaded file
// // // // // //         setOutputFile(imageUrl);
// // // // // //         setOptimizedOutputFile(imageUrl);
// // // // // //         setDensityFile(imageUrl);

// // // // // //         updateChartData(data); // Update charts with fetched data

// // // // // //       } catch (error) {
// // // // // //         console.error("File processing error:", error);
// // // // // //         alert(`Error processing file: ${error.message}`);
// // // // // //         // Reset states on error
// // // // // //         setInputFile(null);
// // // // // //         setOutputFile(null);
// // // // // //         setOptimizedOutputFile(null);
// // // // // //         setDensityFile(null);
// // // // // //         setVehicleCount(0);
// // // // // //         setFps(0);
// // // // // //         setShowGraph(false);
// // // // // //         // Reset chart data to initial empty states
// // // // // //         setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
// // // // // //         setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
// // // // // //         setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
// // // // // //         setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
// // // // // //         setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });
// // // // // //       }
// // // // // //     } else {
// // // // // //       // Reset all states if no file is selected
// // // // // //       setInputFile(null);
// // // // // //       setOutputFile(null);
// // // // // //       setOptimizedOutputFile(null);
// // // // // //       setDensityFile(null);
// // // // // //       setVehicleCount(0);
// // // // // //       setFps(0);
// // // // // //       setShowGraph(false);
// // // // // //       // Reset chart data to initial empty states
// // // // // //       setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
// // // // // //       setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
// // // // // //       setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
// // // // // //       setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
// // // // // //       setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });
// // // // // //     }
// // // // // //   };

// // // // // //   const handleStartWebcam = async () => {
// // // // // //     // Clear file input preview if webcam starts
// // // // // //     setInputFile(null);
// // // // // //     setOutputFile(null);
// // // // // //     setOptimizedOutputFile(null);
// // // // // //     setDensityFile(null);
    
// // // // // //     // Set webcam input URL to the streaming endpoint
// // // // // //     setWebcamInputUrl("http://127.0.0.1:8000/webcam/input_stream/");

// // // // // //     try {
// // // // // //       const response = await fetch("http://127.0.0.1:8000/webcam/start/");
// // // // // //       if (!response.ok) throw new Error("Failed to start webcam backend process.");

// // // // // //       const data = await response.json();
// // // // // //       setWebcamStatus(data.message || "Webcam detection started.");

// // // // // //       // Clear any existing polling interval
// // // // // //       if (webcamPollingIntervalRef.current) {
// // // // // //         clearInterval(webcamPollingIntervalRef.current);
// // // // // //       }

// // // // // //       // Start polling for webcam detection updates (charts and processed output)
// // // // // //       // This interval is for data and the *processed* image, not the raw input stream
// // // // // //       webcamPollingIntervalRef.current = setInterval(async () => {
// // // // // //         try {
// // // // // //           const statusResponse = await fetch("http://127.0.0.1:8000/webcam/status/");
// // // // // //           if (!statusResponse.ok) {
// // // // // //             console.error("Failed to fetch webcam status.");
// // // // // //             clearInterval(webcamPollingIntervalRef.current);
// // // // // //             webcamPollingIntervalRef.current = null;
// // // // // //             return;
// // // // // //           }
// // // // // //           const statusData = await statusResponse.json();

// // // // // //           if (statusData.running) {
// // // // // //             // Update processed output image if available
// // // // // //             if (statusData.output_image_path) {
// // // // // //                 const imageUrlResponse = await fetch(
// // // // // //                     `http://127.0.0.1:8000/get_output_image/?path=${statusData.output_image_path}`
// // // // // //                 );
// // // // // //                 if (imageUrlResponse.ok) {
// // // // // //                     const imageBlob = await imageUrlResponse.blob();
// // // // // //                     const imageUrl = URL.createObjectURL(imageBlob);
// // // // // //                     setOutputFile(imageUrl);
// // // // // //                     setOptimizedOutputFile(imageUrl);
// // // // // //                     setDensityFile(imageUrl);
// // // // // //                 } else {
// // // // // //                     console.error("Failed to fetch webcam output image.");
// // // // // //                 }
// // // // // //             }
// // // // // //             // Update charts and stats
// // // // // //             updateChartData(statusData);
// // // // // //           } else {
// // // // // //             setWebcamStatus("Webcam detection stopped by backend.");
// // // // // //             clearInterval(webcamPollingIntervalRef.current);
// // // // // //             webcamPollingIntervalRef.current = null;
// // // // // //             setWebcamInputUrl(null); // Clear webcam input stream
// // // // // //           }

// // // // // //         } catch (pollError) {
// // // // // //           console.error("Error during webcam status polling:", pollError);
// // // // // //           clearInterval(webcamPollingIntervalRef.current);
// // // // // //           webcamPollingIntervalRef.current = null;
// // // // // //           setWebcamInputUrl(null); // Clear webcam input stream
// // // // // //         }
// // // // // //       }, 1000); // Poll every 1 second for faster chart updates
// // // // // //       // Change to 60000ms (60 seconds) if you want chart updates slower,
// // // // // //       // but the processed output image will still update frequently via image_save_interval.

// // // // // //     } catch (error) {
// // // // // //       console.error("Webcam start error:", error);
// // // // // //       setWebcamStatus("Failed to start webcam detection: " + error.message);
// // // // // //       setWebcamInputUrl(null); // Clear webcam input stream on error
// // // // // //     }
// // // // // //   };

// // // // // //   const handleStopWebcam = async () => {
// // // // // //     try {
// // // // // //       const response = await fetch("http://127.0.0.1:8000/webcam/stop/");
// // // // // //       if (!response.ok) throw new Error("Failed to stop webcam");

// // // // // //       const data = await response.json();
// // // // // //       setWebcamStatus(data.message || "Webcam detection stopped.");

// // // // // //       if (webcamPollingIntervalRef.current) {
// // // // // //         clearInterval(webcamPollingIntervalRef.current);
// // // // // //         webcamPollingIntervalRef.current = null;
// // // // // //       }
// // // // // //       setWebcamInputUrl(null); // Stop displaying webcam input
// // // // // //       // Clear output images and data on stop
// // // // // //       setOutputFile(null);
// // // // // //       setOptimizedOutputFile(null);
// // // // // //       setDensityFile(null);
// // // // // //       setVehicleCount(0);
// // // // // //       setFps(0);
// // // // // //       setShowGraph(false);
// // // // // //       // Reset chart data to initial empty states
// // // // // //       setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
// // // // // //       setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
// // // // // //       setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
// // // // // //       setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
// // // // // //       setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });

// // // // // //     } catch (error) {
// // // // // //       console.error("Webcam stop error:", error);
// // // // // //       setWebcamStatus("Failed to stop webcam detection.");
// // // // // //     }
// // // // // //   };


// // // // // //   return (
// // // // // //     <div style={styles.dashboardContainer}>
// // // // // //       <nav style={styles.navbar}>
// // // // // //         <div style={styles.logo}>
// // // // // //           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
// // // // // //           SkyScan
// // // // // //         </div>
// // // // // //         <ul style={styles.navList}>
// // // // // //           <li><a href="/home" style={styles.navLink}>Home</a></li>
// // // // // //           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
// // // // // //           <li><a href="/home" style={styles.navLink}>Services</a></li>
// // // // // //           <li><a href="/home" style={styles.navLink}>Contact</a></li>
// // // // // //           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
// // // // // //         </ul>
// // // // // //       </nav>

// // // // // //       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

// // // // // //       <div style={styles.timeBox}>
// // // // // //         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
// // // // // //         <p style={styles.dateText}>{time.toDateString()}</p>
// // // // // //       </div>

// // // // // //       <div style={styles.dashboardGrid}>
// // // // // //         <div style={{ ...styles.card, ...styles.uploadSection }}>
// // // // // //           <UploadCloud size={48} style={styles.uploadIcon} />
// // // // // //           {/* Hidden file input */}
// // // // // //           <input
// // // // // //             type="file"
// // // // // //             accept="image/*,video/*"
// // // // // //             onChange={handleFileUpload}
// // // // // //             style={styles.fileInput}
// // // // // //             id="fileInput"
// // // // // //           />

// // // // // //           {/* Styled Upload Label */}
// // // // // //           <label htmlFor="fileInput" style={styles.uploadLabel}>
// // // // // //             Upload Image/Video
// // // // // //           </label>

// // // // // //           {/* Styled Webcam Buttons */}
// // // // // //           <button
// // // // // //             onClick={handleStartWebcam}
// // // // // //             style={{
// // // // // //               ...styles.uploadLabel,
// // // // // //               border: "none",
// // // // // //               backgroundColor: "#00a8cc",
// // // // // //               color: "white",
// // // // // //               marginTop: "10px",
// // // // // //               textAlign: "center",
// // // // // //             }}
// // // // // //           >
// // // // // //             Start Webcam Detection
// // // // // //           </button>
// // // // // //           <button
// // // // // //             onClick={handleStopWebcam}
// // // // // //             style={{
// // // // // //               ...styles.uploadLabel,
// // // // // //               border: "none",
// // // // // //               backgroundColor: "#cc0000",
// // // // // //               color: "white",
// // // // // //               marginTop: "10px",
// // // // // //               textAlign: "center",
// // // // // //             }}
// // // // // //           >
// // // // // //             Stop Webcam Detection
// // // // // //           </button>

// // // // // //           {/* Status Display */}
// // // // // //           {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
// // // // // //         </div>

// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Input</h2>
// // // // // //           {/* Conditional rendering for webcam stream or uploaded file preview */}
// // // // // //           {webcamInputUrl ? (
// // // // // //             <img src={webcamInputUrl} alt="Webcam Input Stream" style={styles.mediaPreview} />
// // // // // //           ) : inputFile ? (
// // // // // //             <img src={inputFile} alt="Uploaded Input" style={styles.mediaPreview} />
// // // // // //           ) : (
// // // // // //             <p style={styles.placeholderText}>No input selected</p>
// // // // // //           )}
// // // // // //         </div>

// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Output</h2>
// // // // // //           {outputFile ? <img src={outputFile} alt="Output" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No output generated</p>}
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <div style={styles.dashboardGrid}>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
// // // // // //           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
// // // // // //           <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p>

// // // // // //           <GaugeChart
// // // // // //             id="fps-gauge"
// // // // // //             nrOfLevels={30}
// // // // // //             percent={Math.min(fps / 60, 1)}
// // // // // //             colors={["#ff0000", "#ffa500", "#00ff00"]}
// // // // // //             arcWidth={0.3}
// // // // // //             textColor="white"
// // // // // //             animate={false}
// // // // // //             needleColor="#ffffff"
// // // // // //             needleBaseColor="#ffffff"
// // // // // //           />
// // // // // //         </div>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Density Map</h2>
// // // // // //           {densityFile ? <img src={densityFile} alt="Density Map" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No data</p>}
// // // // // //         </div>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Optimized Output</h2>
// // // // // //           {optimizedOutputFile ? <img src={optimizedOutputFile} alt="Optimized Output" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No output generated</p>}
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <div style={styles.dashboardGrid}>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
// // // // // //           {lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // // //           {scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // // //         </div>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
// // // // // //           <div style={{ width: "340px", height: "340px" }}>
// // // // // //             {pieChartData.labels.length > 0 ? (
// // // // // //               <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
// // // // // //             ) : (
// // // // // //               <p style={{ color: "gray" }}>No data available</p>
// // // // // //             )}
// // // // // //           </div>
// // // // // //         </div>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
// // // // // //           {barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // // //           {scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // const styles = {
// // // // // //     navbar: {
// // // // // //       display: "flex",
// // // // // //       justifyContent: "flex-start", // Align items to the left
// // // // // //       alignItems: "center",
// // // // // //       backgroundColor: "#1e1e2f",
// // // // // //       padding: "15px 20px",
// // // // // //       position: "fixed",
// // // // // //       width: "110%", // Adjust width
// // // // // //       left: 0, // Align to the left
// // // // // //       top: 0,
// // // // // //       zIndex: 1000,
// // // // // //       borderTopLeftRadius: "10px", // Ensure smooth left corner
// // // // // //     },
  
// // // // // //     logo: {
// // // // // //       display: "flex",
// // // // // //       alignItems: "center",
// // // // // //       gap: "10px",
// // // // // //       color: "white",
// // // // // //       fontSize: "24px",
// // // // // //       fontWeight: "bold",
// // // // // //       marginRight: "auto", // Pushes nav-list to the right
// // // // // //     },
  
// // // // // //     logoImage: {
// // // // // //       width: "40px",
// // // // // //       height: "40px",
// // // // // //       borderRadius: "50%",
// // // // // //       border: "2px solid white",
// // // // // //       objectFit: "cover",
// // // // // //     },
  
// // // // // //     navList: {
// // // // // //       listStyle: "none",
// // // // // //       display: "flex",
// // // // // //       gap: "20px",
// // // // // //       marginRight: "125px",
// // // // // //     },
  
// // // // // //     navItem: {
// // // // // //       display: "inline",
// // // // // //     },
  
// // // // // //     navLink: {
// // // // // //       textDecoration: "none",
// // // // // //       color: "white",
// // // // // //       fontWeight: "bold",
// // // // // //       gap: "30px", // Increased gap between nav items
// // // // // //     },
  
// // // // // //     dashboardContainer: {
// // // // // //       minHeight: "100vh",
// // // // // //       backgroundColor: "#1a1a2e",
// // // // // //       color: "white",
// // // // // //       padding: "20px",
// // // // // //       marginTop: "70px",
// // // // // //     },
  
// // // // // //     dashboardTitle: {
// // // // // //       textAlign: "center",
// // // // // //       fontSize: "24px",
// // // // // //       fontWeight: "bold",
// // // // // //       marginBottom: "20px",
// // // // // //     },
  
// // // // // //     timeBox: {
// // // // // //       textAlign: "center",
// // // // // //       backgroundColor: "#16213e",
// // // // // //       padding: "20px",
// // // // // //       borderRadius: "10px",
// // // // // //       marginBottom: "20px",
// // // // // //     },
  
// // // // // //     timeText: {
// // // // // //       fontSize: "32px",
// // // // // //       fontWeight: "bold",
// // // // // //       color: "#00a8cc",
// // // // // //     },
  
// // // // // //     dateText: {
// // // // // //       fontSize: "18px",
// // // // // //       color: "#d1d1d1",
// // // // // //     },
  
// // // // // //     dashboardGrid: {
// // // // // //       display: "grid",
// // // // // //       gridTemplateColumns: "repeat(3, 1fr)",
// // // // // //       gap: "20px",
// // // // // //       marginBottom: "20px",
// // // // // //     },
  
// // // // // //     card: {
// // // // // //       backgroundColor: "#16213e",
// // // // // //       padding: "20px",
// // // // // //       borderRadius: "10px",
// // // // // //       textAlign: "center",
// // // // // //     },
  
// // // // // //     cardTitle: {
// // // // // //       fontSize: "18px",
// // // // // //       fontWeight: "bold",
// // // // // //       marginBottom: "10px",
// // // // // //     },
  
// // // // // //     uploadSection: {
// // // // // //       display: "flex",
// // // // // //       flexDirection: "column",
// // // // // //       alignItems: "center",
// // // // // //       justifyContent: "center",
// // // // // //     },
  
// // // // // //     uploadIcon: {
// // // // // //       color: "#00a8cc",
// // // // // //       marginBottom: "10px",
// // // // // //     },
  
// // // // // //     uploadLabel: {
// // // // // //       backgroundColor: "#00a8cc",
// // // // // //       padding: "10px",
// // // // // //       borderRadius: "5px",
// // // // // //       cursor: "pointer",
// // // // // //       width: "fit-content", // Adjust to content
// // // // // //       display: "block",     // Make it a block element to take full width and allow margin-top
// // // // // //     },
  
// // // // // //     fileInput: {
// // // // // //       display: "none",
// // // // // //     },
  
// // // // // //     mediaPreview: {
// // // // // //       width: "100%",
// // // // // //       borderRadius: "10px",
// // // // // //     },
  
// // // // // //     placeholderText: {
// // // // // //       color: "gray",
// // // // // //     },
  
// // // // // //     vehicleCount: {
// // // // // //       fontSize: "24px",
// // // // // //       fontWeight: "bold",
// // // // // //       color: "#00a8cc",
// // // // // //     },
  
// // // // // //     fpsText: {
// // // // // //       fontSize: "18px",
// // // // // //       fontWeight: "bold",
// // // // // //       color: "#ffcd56",
// // // // // //     },
// // // // // //   };
// // // // // // export default Dashboard;



// // // // // // import React, { useState, useEffect, useCallback } from "react";
// // // // // // import { UploadCloud } from "lucide-react";
// // // // // // import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
// // // // // // import "chart.js/auto";
// // // // // // import GaugeChart from "react-gauge-chart";
// // // // // // import { Link } from "react-router-dom";
// // // // // // import logo from "../images/drone1.png";
// // // // // // // import img1 from "../images/img1.png"; // Not used directly in dynamic update
// // // // // // // import img2 from "../images/img2.png"; // Will be dynamic
// // // // // // // import img3 from "../images/img3.png"; // Not used directly in dynamic update
// // // // // // // import img4 from "../images/optimized_output.png"; // Will be dynamic

// // // // // // const Dashboard = () => {
// // // // // //   const [inputFile, setInputFile] = useState(null);
// // // // // //   const [outputFile, setOutputFile] = useState(null);
// // // // // //   const [optimizedOutputFile, setOptimizedOutputFile] = useState(null); // Will now point to same as outputFile
// // // // // //   const [densityFile, setDensityFile] = useState(null); // Will now point to same as outputFile
// // // // // //   const [webcamStatus, setWebcamStatus] = useState("");
// // // // // //   const [time, setTime] = useState(new Date());
// // // // // //   const [vehicleCount, setVehicleCount] = useState(0);
// // // // // //   const [fps, setFps] = useState(0);

// // // // // //   const [showGraph, setShowGraph] = useState(false);
// // // // // //   const [lineChartData, setLineChartData] = useState({
// // // // // //     labels: [],
// // // // // //     datasets: [
// // // // // //       {
// // // // // //         label: "Traffic Flow",
// // // // // //         data: [],
// // // // // //         borderColor: "blue",
// // // // // //         backgroundColor: "rgba(0, 0, 255, 0.1)",
// // // // // //       },
// // // // // //     ],
// // // // // //   });
// // // // // //   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
// // // // // //     labels: [],
// // // // // //     datasets: [
// // // // // //       { label: "Congestion Dots", data: [], backgroundColor: "blue" },
// // // // // //     ],
// // // // // //   });
// // // // // //   const [barChartData, setBarChartData] = useState({
// // // // // //     labels: ["Low", "Medium", "High"],
// // // // // //     datasets: [
// // // // // //       {
// // // // // //         label: "Traffic Levels",
// // // // // //         data: [0, 0, 0],
// // // // // //         backgroundColor: ["green", "yellow", "red"],
// // // // // //       },
// // // // // //     ],
// // // // // //   });
// // // // // //   const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
// // // // // //     labels: [],
// // // // // //     datasets: [
// // // // // //       { label: "Congestion Dots", data: [], backgroundColor: "blue" },
// // // // // //     ],
// // // // // //   });
// // // // // //   const [pieChartData, setPieChartData] = useState({
// // // // // //     labels: [],
// // // // // //     datasets: [{ data: [], backgroundColor: [] }],
// // // // // //   });

// // // // // //   useEffect(() => {
// // // // // //     const timer = setInterval(() => setTime(new Date()), 1000);
// // // // // //     return () => clearInterval(timer);
// // // // // //   }, []);

// // // // // //   // Function to update chart data based on backend response
// // // // // //   const updateChartData = useCallback((data) => {
// // // // // //     const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

// // // // // //     // Update main stats
// // // // // //     setVehicleCount(vehicle_count);
// // // // // //     setFps(fps);

// // // // // //     // Pie Chart Data (Vehicle Type Distribution)
// // // // // //     const pieLabels = Object.keys(vehicle_types);
// // // // // //     const pieCounts = Object.values(vehicle_types);
// // // // // //     const pieColors = pieLabels.map((_, i) =>
// // // // // //       `hsl(${i * 60}, 70%, 50%)`
// // // // // //     ); // Dynamic colors
// // // // // //     setPieChartData({
// // // // // //       labels: pieLabels,
// // // // // //       datasets: [
// // // // // //         {
// // // // // //           data: pieCounts,
// // // // // //           backgroundColor: pieColors,
// // // // // //         },
// // // // // //       ],
// // // // // //     });

// // // // // //     // Line Chart Data (Traffic Flow Over Time)
// // // // // //     // For simplicity, using a time label and current vehicle count.
// // // // // //     // For real-time flow, you'd accumulate data over multiple webcam fetches.
// // // // // //     const flowLabels = traffic_flow_data.map(item => item.time);
// // // // // //     const flowCounts = traffic_flow_data.map(item => item.count);
// // // // // //     setLineChartData(prevData => {
// // // // // //         // Append new data, keep only a certain number of recent points if needed
// // // // // //         const newLabels = [...prevData.labels, ...flowLabels];
// // // // // //         const newData = [...prevData.datasets[0].data, ...flowCounts];

// // // // // //         // Keep last 10 data points for a moving window effect on the line chart
// // // // // //         const maxPoints = 10;
// // // // // //         if (newLabels.length > maxPoints) {
// // // // // //             return {
// // // // // //                 labels: newLabels.slice(-maxPoints),
// // // // // //                 datasets: [{ ...prevData.datasets[0], data: newData.slice(-maxPoints) }],
// // // // // //             };
// // // // // //         }
// // // // // //         return {
// // // // // //             labels: newLabels,
// // // // // //             datasets: [{ ...prevData.datasets[0], data: newData }],
// // // // // //         };
// // // // // //     });


// // // // // //     // Scatter Flow Dots Chart Data
// // // // // //     // Similar to line chart, accumulate data over time for more meaningful scatter
// // // // // //     setScatterFlowDotsChartData(prevData => {
// // // // // //         const newScatterPoints = traffic_flow_data.map((item, index) => ({
// // // // // //             x: prevData.labels.length + index, // Use a simple index for x-axis for now
// // // // // //             y: item.count
// // // // // //         }));

// // // // // //         const combinedData = [...prevData.datasets[0].data, ...newScatterPoints];
        
// // // // // //         // Keep last 10 points for scatter if it's too much data
// // // // // //         const maxScatterPoints = 20;
// // // // // //         if (combinedData.length > maxScatterPoints) {
// // // // // //             return {
// // // // // //                 ...prevData,
// // // // // //                 datasets: [{ ...prevData.datasets[0], data: combinedData.slice(-maxScatterPoints) }],
// // // // // //             };
// // // // // //         }
// // // // // //         return {
// // // // // //             ...prevData,
// // // // // //             datasets: [{ ...prevData.datasets[0], data: combinedData }],
// // // // // //         };
// // // // // //     });


// // // // // //     // Bar Chart Data (Traffic Congestion Levels)
// // // // // //     // Assuming congestion_data gives a single level for the current detection
// // // // // //     const lowCount = congestion_data.filter(item => item.level === "Low").length;
// // // // // //     const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
// // // // // //     const highCount = congestion_data.filter(item => item.level === "High").length;

// // // // // //     setBarChartData(prevData => {
// // // // // //       // This will update the total count for each level
// // // // // //       const updatedData = [...prevData.datasets[0].data];
// // // // // //       updatedData[0] += lowCount;
// // // // // //       updatedData[1] += mediumCount;
// // // // // //       updatedData[2] += highCount;

// // // // // //       return {
// // // // // //         ...prevData,
// // // // // //         datasets: [{ ...prevData.datasets[0], data: updatedData }],
// // // // // //       };
// // // // // //     });


// // // // // //     // Scatter Congestion Chart Data
// // // // // //     setScatterCongestionChartData(prevData => {
// // // // // //         const newCongestionPoints = congestion_data.map(item => {
// // // // // //             let xValue;
// // // // // //             if (item.level === "Low") xValue = 1;
// // // // // //             else if (item.level === "Medium") xValue = 2;
// // // // // //             else xValue = 3;
// // // // // //             return { x: xValue + (Math.random() - 0.5) * 0.5, y: item.count + (Math.random() - 0.5) * 5 }; // Add some jitter
// // // // // //         });

// // // // // //         const combinedData = [...prevData.datasets[0].data, ...newCongestionPoints];
        
// // // // // //         const maxScatterCongestionPoints = 30; // Limit for this scatter plot too
// // // // // //         if (combinedData.length > maxScatterCongestionPoints) {
// // // // // //             return {
// // // // // //                 ...prevData,
// // // // // //                 datasets: [{ ...prevData.datasets[0], data: combinedData.slice(-maxScatterCongestionPoints) }],
// // // // // //             };
// // // // // //         }
// // // // // //         return {
// // // // // //             ...prevData,
// // // // // //             datasets: [{ ...prevData.datasets[0], data: combinedData }],
// // // // // //         };
// // // // // //     });

// // // // // //     setShowGraph(true);
// // // // // //   }, []); // Empty dependency array means this function is created once

// // // // // //   const handleFileUpload = async (event) => {
// // // // // //     const file = event.target.files[0];
// // // // // //     if (file) {
// // // // // //       const formData = new FormData();
// // // // // //       formData.append("file", file);
// // // // // //       try {
// // // // // //         const response = await fetch("http://127.00.0.1:8000/predict/", {
// // // // // //           method: "POST",
// // // // // //           body: formData,
// // // // // //         });

// // // // // //         if (!response.ok) {
// // // // // //           throw new Error(`HTTP error! Status: ${response.status}`);
// // // // // //         }

// // // // // //         const data = await response.json();
// // // // // //         console.log("Prediction data:", data);

// // // // // //         // Fetch the image separately using the returned path
// // // // // //         const imageUrlResponse = await fetch(
// // // // // //           `http://127.00.0.1:8000/get_output_image/?path=${data.output_image_path}`
// // // // // //         );
// // // // // //         if (!imageUrlResponse.ok) {
// // // // // //           throw new Error(`Failed to fetch image: ${imageUrlResponse.status}`);
// // // // // //         }
// // // // // //         const imageBlob = await imageUrlResponse.blob();
// // // // // //         const imageUrl = URL.createObjectURL(imageBlob);

// // // // // //         setInputFile(URL.createObjectURL(file));
// // // // // //         setOutputFile(imageUrl);
// // // // // //         setOptimizedOutputFile(imageUrl); // Both point to the same image
// // // // // //         setDensityFile(imageUrl); // Both point to the same image

// // // // // //         updateChartData(data); // Update charts with fetched data

// // // // // //       } catch (error) {
// // // // // //         console.error("File processing error:", error);
// // // // // //         alert(`Error processing file: ${error.message}`);
// // // // // //         // Reset state on error
// // // // // //         setInputFile(null);
// // // // // //         setOutputFile(null);
// // // // // //         setOptimizedOutputFile(null);
// // // // // //         setDensityFile(null);
// // // // // //         setVehicleCount(0);
// // // // // //         setFps(0);
// // // // // //         setShowGraph(false);
// // // // // //         setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
// // // // // //         setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)" }] });
// // // // // //         setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue" }] });
// // // // // //         setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
// // // // // //         setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue" }] });
// // // // // //       }
// // // // // //     } else {
// // // // // //       // Reset all states if no file is selected
// // // // // //       setInputFile(null);
// // // // // //       setOutputFile(null);
// // // // // //       setOptimizedOutputFile(null);
// // // // // //       setDensityFile(null);
// // // // // //       setVehicleCount(0);
// // // // // //       setFps(0);
// // // // // //       setShowGraph(false);
// // // // // //       setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
// // // // // //       setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)" }] });
// // // // // //       setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue" }] });
// // // // // //       setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
// // // // // //       setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue" }] });
// // // // // //     }
// // // // // //   };

// // // // // //   const handleStartWebcam = async () => {
// // // // // //     try {
// // // // // //       const response = await fetch("http://127.00.0.1:8000/webcam/start/");
// // // // // //       if (!response.ok) throw new Error("Failed to start webcam");

// // // // // //       const data = await response.json();
// // // // // //       setWebcamStatus(data.message || "Webcam detection started.");

// // // // // //       // Start polling for webcam updates
// // // // // //       // This will fetch new data and image every 5 seconds (adjust as needed)
// // // // // //       const webcamPollInterval = setInterval(async () => {
// // // // // //         try {
// // // // // //           const statusResponse = await fetch("http://127.00.0.1:8000/webcam/status/");
// // // // // //           if (!statusResponse.ok) {
// // // // // //             console.error("Failed to fetch webcam status.");
// // // // // //             clearInterval(webcamPollInterval); // Stop polling on error
// // // // // //             return;
// // // // // //           }
// // // // // //           const statusData = await statusResponse.json();

// // // // // //           if (statusData.running) {
// // // // // //             // Update image if available
// // // // // //             if (statusData.output_image_path) {
// // // // // //                 const imageUrlResponse = await fetch(
// // // // // //                     `http://127.00.0.1:8000/get_output_image/?path=${statusData.output_image_path}`
// // // // // //                 );
// // // // // //                 if (imageUrlResponse.ok) {
// // // // // //                     const imageBlob = await imageUrlResponse.blob();
// // // // // //                     const imageUrl = URL.createObjectURL(imageBlob);
// // // // // //                     setOutputFile(imageUrl);
// // // // // //                     setOptimizedOutputFile(imageUrl);
// // // // // //                     setDensityFile(imageUrl);
// // // // // //                 } else {
// // // // // //                     console.error("Failed to fetch webcam output image.");
// // // // // //                 }
// // // // // //             }
// // // // // //             // Update charts and stats
// // // // // //             updateChartData(statusData);
// // // // // //           } else {
// // // // // //             setWebcamStatus("Webcam detection stopped by backend.");
// // // // // //             clearInterval(webcamPollInterval); // Stop polling
// // // // // //           }

// // // // // //         } catch (pollError) {
// // // // // //           console.error("Error during webcam status polling:", pollError);
// // // // // //           clearInterval(webcamPollInterval); // Stop polling on error
// // // // // //         }
// // // // // //       }, 5000); // Poll every 5 seconds for updates. Adjust this to 60000ms for 60 seconds.

// // // // // //       // Store the interval ID so it can be cleared later if needed (e.g., when component unmounts or user stops webcam)
// // // // // //       // You might want a "Stop Webcam" button to trigger /webcam/stop/ and clear this interval.
// // // // // //       // For now, it will continue polling until an error or backend stops.
// // // // // //       // For a clean solution, consider adding a state variable for the intervalId and a "Stop Webcam" button.

// // // // // //     } catch (error) {
// // // // // //       console.error("Webcam start error:", error);
// // // // // //       setWebcamStatus("Failed to start webcam detection.");
// // // // // //     }
// // // // // //   };

// // // // // //   const handleStopWebcam = async () => {
// // // // // //     try {
// // // // // //       const response = await fetch("http://127.00.0.1:8000/webcam/stop/");
// // // // // //       if (!response.ok) throw new Error("Failed to stop webcam");

// // // // // //       const data = await response.json();
// // // // // //       setWebcamStatus(data.message || "Webcam detection stopped.");
// // // // // //       // You'll also need to clear the polling interval here if you implemented it
// // // // // //       // clearInterval(yourPollingIntervalId);
// // // // // //     } catch (error) {
// // // // // //       console.error("Webcam stop error:", error);
// // // // // //       setWebcamStatus("Failed to stop webcam detection.");
// // // // // //     }
// // // // // //   };


// // // // // //   return (
// // // // // //     <div style={styles.dashboardContainer}>
// // // // // //       <nav style={styles.navbar}>
// // // // // //         <div style={styles.logo}>
// // // // // //           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
// // // // // //           SkyScan
// // // // // //         </div>
// // // // // //         <ul style={styles.navList}>
// // // // // //           <li><a href="/home" style={styles.navLink}>Home</a></li>
// // // // // //           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
// // // // // //           <li><a href="/home" style={styles.navLink}>Services</a></li>
// // // // // //           <li><a href="/home" style={styles.navLink}>Contact</a></li>
// // // // // //           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
// // // // // //         </ul>
// // // // // //       </nav>

// // // // // //       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

// // // // // //       <div style={styles.timeBox}>
// // // // // //         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
// // // // // //         <p style={styles.dateText}>{time.toDateString()}</p>
// // // // // //       </div>

// // // // // //       <div style={styles.dashboardGrid}>
// // // // // //         <div style={{ ...styles.card, ...styles.uploadSection }}>
// // // // // //           <UploadCloud size={48} style={styles.uploadIcon} />
// // // // // //           {/* Hidden file input */}
// // // // // //           <input
// // // // // //             type="file"
// // // // // //             accept="image/*,video/*"
// // // // // //             onChange={handleFileUpload}
// // // // // //             style={styles.fileInput}
// // // // // //             id="fileInput"
// // // // // //           />

// // // // // //           {/* Styled Upload Label */}
// // // // // //           <label htmlFor="fileInput" style={styles.uploadLabel}>
// // // // // //             Upload Image/Video
// // // // // //           </label>

// // // // // //           {/* Styled Webcam Button */}
// // // // // //           <button
// // // // // //             onClick={handleStartWebcam}
// // // // // //             style={{
// // // // // //               ...styles.uploadLabel,
// // // // // //               border: "none",
// // // // // //               backgroundColor: "#00a8cc",
// // // // // //               color: "white",
// // // // // //               marginTop: "10px",
// // // // // //               textAlign: "center",
// // // // // //             }}
// // // // // //           >
// // // // // //             Start Webcam Detection
// // // // // //           </button>
// // // // // //           <button
// // // // // //             onClick={handleStopWebcam}
// // // // // //             style={{
// // // // // //               ...styles.uploadLabel,
// // // // // //               border: "none",
// // // // // //               backgroundColor: "#cc0000", // Red color for stop
// // // // // //               color: "white",
// // // // // //               marginTop: "10px",
// // // // // //               textAlign: "center",
// // // // // //             }}
// // // // // //           >
// // // // // //             Stop Webcam Detection
// // // // // //           </button>

// // // // // //           {/* Status Display */}
// // // // // //           {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
// // // // // //         </div>

// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Input</h2>
// // // // // //           {inputFile ? <img src={inputFile} alt="Input" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No input uploaded</p>}
// // // // // //         </div>

// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Output</h2>
// // // // // //           {outputFile ? <img src={outputFile} alt="Output" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No output generated</p>}
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <div style={styles.dashboardGrid}>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
// // // // // //           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
// // // // // //           <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p> {/* Display FPS with 2 decimal places */}

// // // // // //           <GaugeChart
// // // // // //             id="fps-gauge"
// // // // // //             nrOfLevels={30}
// // // // // //             percent={Math.min(fps / 60, 1)} // Cap at 100% (e.g., if max expected FPS is 60)
// // // // // //             colors={["#ff0000", "#ffa500", "#00ff00"]}
// // // // // //             arcWidth={0.3}
// // // // // //             textColor="white"
// // // // // //             animate={false}
// // // // // //             needleColor="#ffffff"
// // // // // //             needleBaseColor="#ffffff"
// // // // // //           />
// // // // // //         </div>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Density Map</h2>
// // // // // //           {densityFile ? <img src={densityFile} alt="Density Map" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No data</p>}
// // // // // //         </div>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Optimized Output</h2>
// // // // // //           {optimizedOutputFile ? <img src={optimizedOutputFile} alt="Optimized Output" style={styles.mediaPreview} /> : <p style={styles.placeholderText}>No output generated</p>}
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       <div style={styles.dashboardGrid}>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
// // // // // //           {lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // // //           {scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // // //         </div>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
// // // // // //           <div style={{ width: "340px", height: "340px" }}>
// // // // // //             {pieChartData.labels.length > 0 ? (
// // // // // //               <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
// // // // // //             ) : (
// // // // // //               <p style={{ color: "gray" }}>No data available</p>
// // // // // //             )}
// // // // // //           </div>
// // // // // //         </div>
// // // // // //         <div style={styles.card}>
// // // // // //           <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
// // // // // //           {barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // // //           {scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // const styles = {
// // // // // //   navbar: {
// // // // // //     display: "flex",
// // // // // //     justifyContent: "flex-start", // Align items to the left
// // // // // //     alignItems: "center",
// // // // // //     backgroundColor: "#1e1e2f",
// // // // // //     padding: "15px 20px",
// // // // // //     position: "fixed",
// // // // // //     width: "110%", // Adjust width
// // // // // //     left: 0, // Align to the left
// // // // // //     top: 0,
// // // // // //     zIndex: 1000,
// // // // // //     borderTopLeftRadius: "10px", // Ensure smooth left corner
// // // // // //   },

// // // // // //   logo: {
// // // // // //     display: "flex",
// // // // // //     alignItems: "center",
// // // // // //     gap: "10px",
// // // // // //     color: "white",
// // // // // //     fontSize: "24px",
// // // // // //     fontWeight: "bold",
// // // // // //     marginRight: "auto", // Pushes nav-list to the right
// // // // // //   },

// // // // // //   logoImage: {
// // // // // //     width: "40px",
// // // // // //     height: "40px",
// // // // // //     borderRadius: "50%",
// // // // // //     border: "2px solid white",
// // // // // //     objectFit: "cover",
// // // // // //   },

// // // // // //   navList: {
// // // // // //     listStyle: "none",
// // // // // //     display: "flex",
// // // // // //     gap: "20px",
// // // // // //     marginRight: "125px",
// // // // // //   },

// // // // // //   navItem: {
// // // // // //     display: "inline",
// // // // // //   },

// // // // // //   navLink: {
// // // // // //     textDecoration: "none",
// // // // // //     color: "white",
// // // // // //     fontWeight: "bold",
// // // // // //     gap: "30px", // Increased gap between nav items
// // // // // //   },

// // // // // //   dashboardContainer: {
// // // // // //     minHeight: "100vh",
// // // // // //     backgroundColor: "#1a1a2e",
// // // // // //     color: "white",
// // // // // //     padding: "20px",
// // // // // //     marginTop: "70px",
// // // // // //   },

// // // // // //   dashboardTitle: {
// // // // // //     textAlign: "center",
// // // // // //     fontSize: "24px",
// // // // // //     fontWeight: "bold",
// // // // // //     marginBottom: "20px",
// // // // // //   },

// // // // // //   timeBox: {
// // // // // //     textAlign: "center",
// // // // // //     backgroundColor: "#16213e",
// // // // // //     padding: "20px",
// // // // // //     borderRadius: "10px",
// // // // // //     marginBottom: "20px",
// // // // // //   },

// // // // // //   timeText: {
// // // // // //     fontSize: "32px",
// // // // // //     fontWeight: "bold",
// // // // // //     color: "#00a8cc",
// // // // // //   },

// // // // // //   dateText: {
// // // // // //     fontSize: "18px",
// // // // // //     color: "#d1d1d1",
// // // // // //   },

// // // // // //   dashboardGrid: {
// // // // // //     display: "grid",
// // // // // //     gridTemplateColumns: "repeat(3, 1fr)",
// // // // // //     gap: "20px",
// // // // // //     marginBottom: "20px",
// // // // // //   },

// // // // // //   card: {
// // // // // //     backgroundColor: "#16213e",
// // // // // //     padding: "20px",
// // // // // //     borderRadius: "10px",
// // // // // //     textAlign: "center",
// // // // // //   },

// // // // // //   cardTitle: {
// // // // // //     fontSize: "18px",
// // // // // //     fontWeight: "bold",
// // // // // //     marginBottom: "10px",
// // // // // //   },

// // // // // //   uploadSection: {
// // // // // //     display: "flex",
// // // // // //     flexDirection: "column",
// // // // // //     alignItems: "center",
// // // // // //     justifyContent: "center",
// // // // // //   },

// // // // // //   uploadIcon: {
// // // // // //     color: "#00a8cc",
// // // // // //     marginBottom: "10px",
// // // // // //   },

// // // // // //   uploadLabel: {
// // // // // //     backgroundColor: "#00a8cc",
// // // // // //     padding: "10px",
// // // // // //     borderRadius: "5px",
// // // // // //     cursor: "pointer",
// // // // // //     width: "fit-content", // Adjust to content
// // // // // //     display: "block",     // Make it a block element to take full width and allow margin-top
// // // // // //   },

// // // // // //   fileInput: {
// // // // // //     display: "none",
// // // // // //   },

// // // // // //   mediaPreview: {
// // // // // //     width: "100%",
// // // // // //     borderRadius: "10px",
// // // // // //   },

// // // // // //   placeholderText: {
// // // // // //     color: "gray",
// // // // // //   },

// // // // // //   vehicleCount: {
// // // // // //     fontSize: "24px",
// // // // // //     fontWeight: "bold",
// // // // // //     color: "#00a8cc",
// // // // // //   },

// // // // // //   fpsText: {
// // // // // //     fontSize: "18px",
// // // // // //     fontWeight: "bold",
// // // // // //     color: "#ffcd56",
// // // // // //   },
// // // // // // };
// // // // // // export default Dashboard;




























































// // // // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // // // import { UploadCloud } from "lucide-react";
// // // // // import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
// // // // // import "chart.js/auto";
// // // // // import GaugeChart from "react-gauge-chart";
// // // // // import { Link } from "react-router-dom";
// // // // // import logo from "../images/drone1.png";

// // // // // const Dashboard = () => {
// // // // //   const [inputFile, setInputFile] = useState(null); // For file upload input
// // // // //   const [outputFile, setOutputFile] = useState(null); // For file upload output
// // // // //   const [optimizedOutputFile, setOptimizedOutputFile] = useState(null); // For file upload optimized output
// // // // //   const [densityFile, setDensityFile] = useState(null); // For file upload density map

// // // // //   // New state variables for webcam streaming display
// // // // //   const [webcamInputFrame, setWebcamInputFrame] = useState(null);
// // // // //   const [webcamOutputFrame, setWebcamOutputFrame] = useState(null);

// // // // //   const [webcamStatus, setWebcamStatus] = useState("");
// // // // //   const [time, setTime] = useState(new Date());
// // // // //   const [vehicleCount, setVehicleCount] = useState(0);
// // // // //   const [fps, setFps] = useState(0);

// // // // //   const [showGraph, setShowGraph] = useState(false);
// // // // //   const [lineChartData, setLineChartData] = useState({
// // // // //     labels: [],
// // // // //     datasets: [
// // // // //       {
// // // // //         label: "Traffic Flow",
// // // // //         data: [],
// // // // //         borderColor: "blue",
// // // // //         backgroundColor: "rgba(0, 0, 255, 0.1)",
// // // // //       },
// // // // //     ],
// // // // //   });
// // // // //   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
// // // // //     labels: [],
// // // // //     datasets: [
// // // // //       { label: "Congestion Dots", data: [], backgroundColor: "blue" },
// // // // //     ],
// // // // //   });
// // // // //   const [barChartData, setBarChartData] = useState({
// // // // //     labels: ["Low", "Medium", "High"],
// // // // //     datasets: [
// // // // //       {
// // // // //         label: "Traffic Levels",
// // // // //         data: [0, 0, 0],
// // // // //         backgroundColor: ["green", "yellow", "red"],
// // // // //       },
// // // // //     ],
// // // // //   });
// // // // //   const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
// // // // //     labels: [],
// // // // //     datasets: [
// // // // //       { label: "Congestion Dots", data: [], backgroundColor: "blue" },
// // // // //     ],
// // // // //   });
// // // // //   const [pieChartData, setPieChartData] = useState({
// // // // //     labels: [],
// // // // //     datasets: [{ data: [], backgroundColor: [] }],
// // // // //   });

// // // // //   const webcamPollIntervalRef = useRef(null);

// // // // //   useEffect(() => {
// // // // //     const timer = setInterval(() => setTime(new Date()), 1000);
// // // // //     return () => clearInterval(timer);
// // // // //   }, []);

// // // // //   // Function to update chart data based on backend response
// // // // //   // This function is now more generic to handle both file upload and webcam data structures
// // // // //   const updateChartData = useCallback((data) => {
// // // // //     const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

// // // // //     setVehicleCount(vehicle_count);
// // // // //     setFps(fps);

// // // // //     const pieLabels = Object.keys(vehicle_types);
// // // // //     const pieCounts = Object.values(vehicle_types);
// // // // //     const pieColors = pieLabels.map((_, i) =>
// // // // //       `hsl(${i * 60}, 70%, 50%)`
// // // // //     );
// // // // //     setPieChartData({
// // // // //       labels: pieLabels,
// // // // //       datasets: [
// // // // //         {
// // // // //           data: pieCounts,
// // // // //           backgroundColor: pieColors,
// // // // //         },
// // // // //       ],
// // // // //     });

// // // // //     setLineChartData(prevData => {
// // // // //         const newLabels = traffic_flow_data.map(item => item.time);
// // // // //         const newData = traffic_flow_data.map(item => item.count);
// // // // //         // Only keep the latest data from the backend, as backend is now managing history
// // // // //         return {
// // // // //             labels: newLabels,
// // // // //             datasets: [{ ...prevData.datasets[0], data: newData }],
// // // // //         };
// // // // //     });

// // // // //     setScatterFlowDotsChartData(prevData => {
// // // // //         const newScatterPoints = traffic_flow_data.map((item) => ({
// // // // //             x: item.time, // Use time directly for scatter X
// // // // //             y: item.count
// // // // //         }));
// // // // //         // Only keep the latest data from the backend
// // // // //         return {
// // // // //             labels: traffic_flow_data.map(item => item.time),
// // // // //             datasets: [{ ...prevData.datasets[0], data: newScatterPoints }],
// // // // //         };
// // // // //     });

// // // // //     setBarChartData(prevData => {
// // // // //       // Re-evaluate current congestion levels from the latest data
// // // // //       const lowCount = congestion_data.filter(item => item.level === "Low").length;
// // // // //       const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
// // // // //       const highCount = congestion_data.filter(item => item.level === "High").length;

// // // // //       // For bar chart, we might want cumulative data or just current counts
// // // // //       // Let's assume for real-time, you want current counts or a very recent average.
// // // // //       // If you want cumulative, you'd add to previous state.
// // // // //       // For now, let's just show the distribution based on the *last received* congestion_data points.
// // // // //       // Or, better, if congestion_data provides aggregates:
// // // // //       // For simplicity, we'll re-calculate from current congestion_data.
// // // // //       return {
// // // // //         ...prevData,
// // // // //         datasets: [{ ...prevData.datasets[0], data: [lowCount, mediumCount, highCount] }],
// // // // //       };
// // // // //     });

// // // // //     setScatterCongestionChartData(prevData => {
// // // // //         const newCongestionPoints = congestion_data.map(item => {
// // // // //             let xValue;
// // // // //             if (item.level === "Low") xValue = 1;
// // // // //             else if (item.level === "Medium") xValue = 2;
// // // // //             else xValue = 3;
// // // // //             // Use time for a scatter X-axis or just a counter for new points
// // // // //             return { x: item.time, y: item.count }; // Using time for X, count for Y
// // // // //         });
// // // // //         // Only keep the latest data from the backend
// // // // //         return {
// // // // //             labels: congestion_data.map(item => item.time),
// // // // //             datasets: [{ ...prevData.datasets[0], data: newCongestionPoints }],
// // // // //         };
// // // // //     });

// // // // //     setShowGraph(true);
// // // // //   }, []);

// // // // //   const resetAllStates = () => {
// // // // //     setInputFile(null);
// // // // //     setOutputFile(null);
// // // // //     setOptimizedOutputFile(null);
// // // // //     setDensityFile(null);
// // // // //     setWebcamInputFrame(null);
// // // // //     setWebcamOutputFrame(null);
// // // // //     setVehicleCount(0);
// // // // //     setFps(0);
// // // // //     setShowGraph(false);
// // // // //     setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
// // // // //     setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)" }] });
// // // // //     setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue" }] });
// // // // //     setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
// // // // //     setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue" }] });
// // // // //     setWebcamStatus("");
// // // // //   };

// // // // //   const handleFileUpload = async (event) => {
// // // // //     // Stop any active webcam stream/polling
// // // // //     if (webcamPollIntervalRef.current) {
// // // // //         clearInterval(webcamPollIntervalRef.current);
// // // // //         webcamPollIntervalRef.current = null;
// // // // //         setWebcamStatus("Webcam polling stopped due to file upload.");
// // // // //         // Ensure backend webcam thread is also stopped
// // // // //         fetch("http://127.0.0.1:8000/webcam/stop/").catch(e => console.error("Error stopping webcam via API:", e));
// // // // //     }
// // // // //     resetAllStates(); // Clear all previous states

// // // // //     const file = event.target.files[0];
// // // // //     if (file) {
// // // // //       const formData = new FormData();
// // // // //       formData.append("file", file);
// // // // //       try {
// // // // //         const response = await fetch("http://127.00.0.1:8000/predict/", {
// // // // //           method: "POST",
// // // // //           body: formData,
// // // // //         });

// // // // //         if (!response.ok) {
// // // // //           throw new Error(`HTTP error! Status: ${response.status}`);
// // // // //         }

// // // // //         const data = await response.json();
// // // // //         console.log("Prediction data:", data);

// // // // //         // For file uploads, the backend sends Base64 directly now
// // // // //         if (data.output_image_base64) {
// // // // //             setInputFile(URL.createObjectURL(file)); // Display the original uploaded file
// // // // //             const outputImageUrl = `data:image/jpeg;base64,${data.output_image_base64}`;
// // // // //             setOutputFile(outputImageUrl);
// // // // //             setOptimizedOutputFile(outputImageUrl); // Use the same for optimized
// // // // //             setDensityFile(outputImageUrl); // Use the same for density (if applicable)
// // // // //         } else {
// // // // //             console.warn("No output_image_base64 received for file upload.");
// // // // //         }
// // // // //         updateChartData(data); // Update charts with fetched data

// // // // //       } catch (error) {
// // // // //         console.error("File processing error:", error);
// // // // //         alert(`Error processing file: ${error.message}`);
// // // // //         resetAllStates(); // Reset on error
// // // // //       }
// // // // //     } else {
// // // // //       resetAllStates(); // Reset if no file selected
// // // // //     }
// // // // //   };

// // // // //   const handleStartWebcam = async () => {
// // // // //     // Clear any existing intervals
// // // // //     if (webcamPollIntervalRef.current) {
// // // // //         clearInterval(webcamPollIntervalRef.current);
// // // // //         webcamPollIntervalRef.current = null;
// // // // //     }
// // // // //     resetAllStates(); // Clear previous states before starting webcam

// // // // //     try {
// // // // //       const response = await fetch("http://127.00.0.1:8000/webcam/start/");
// // // // //       if (!response.ok) throw new Error("Failed to start webcam");

// // // // //       const data = await response.json();
// // // // //       setWebcamStatus(data.message || "Webcam detection started.");

// // // // //       // Start polling for webcam updates much faster
// // // // //       // This is the key change for "as fast as possible" visuals
// // // // //       const WEBCAM_POLL_INTERVAL_MS = 200; // Poll every 200 milliseconds (5 FPS updates)

// // // // //       webcamPollIntervalRef.current = setInterval(async () => {
// // // // //         try {
// // // // //           const statusResponse = await fetch("http://127.00.0.1:8000/webcam/status/");
// // // // //           if (!statusResponse.ok) {
// // // // //             console.error("Failed to fetch webcam status.");
// // // // //             clearInterval(webcamPollIntervalRef.current);
// // // // //             webcamPollIntervalRef.current = null;
// // // // //             setWebcamStatus("Webcam polling stopped due to backend error.");
// // // // //             return;
// // // // //           }
// // // // //           const statusData = await statusResponse.json();

// // // // //           if (statusData.running) {
// // // // //             // Update input and output images from Base64
// // // // //             if (statusData.input_image_base64) {
// // // // //                 setWebcamInputFrame(`data:image/jpeg;base64,${statusData.input_image_base64}`);
// // // // //             } else {
// // // // //                 setWebcamInputFrame(null);
// // // // //             }
// // // // //             if (statusData.output_image_base64) {
// // // // //                 setWebcamOutputFrame(`data:image/jpeg;base64,${statusData.output_image_base64}`);
// // // // //                 // For webcam, density map and optimized output also show the processed frame
// // // // //                 setDensityFile(`data:image/jpeg;base64,${statusData.output_image_base64}`);
// // // // //                 setOptimizedOutputFile(`data:image/jpeg;base64,${statusData.output_image_base64}`);
// // // // //             } else {
// // // // //                 setWebcamOutputFrame(null);
// // // // //                 setDensityFile(null);
// // // // //                 setOptimizedOutputFile(null);
// // // // //             }
            
// // // // //             updateChartData(statusData); // Update charts
// // // // //           } else {
// // // // //             setWebcamStatus("Webcam detection stopped by backend.");
// // // // //             clearInterval(webcamPollIntervalRef.current);
// // // // //             webcamPollIntervalRef.current = null;
// // // // //             resetAllStates(); // Reset all states when webcam stops
// // // // //           }

// // // // //         } catch (pollError) {
// // // // //           console.error("Error during webcam status polling:", pollError);
// // // // //           clearInterval(webcamPollIntervalRef.current);
// // // // //           webcamPollIntervalRef.current = null;
// // // // //           setWebcamStatus("Error during webcam streaming.");
// // // // //           resetAllStates(); // Reset on polling error
// // // // //         }
// // // // //       }, WEBCAM_POLL_INTERVAL_MS); // Use the faster interval here

// // // // //     } catch (error) {
// // // // //       console.error("Webcam start error:", error);
// // // // //       setWebcamStatus("Failed to start webcam detection.");
// // // // //       resetAllStates(); // Reset on start error
// // // // //     }
// // // // //   };

// // // // //   const handleStopWebcam = async () => {
// // // // //     // Clear the polling interval immediately
// // // // //     if (webcamPollIntervalRef.current) {
// // // // //         clearInterval(webcamPollIntervalRef.current);
// // // // //         webcamPollIntervalRef.current = null;
// // // // //     }
    
// // // // //     try {
// // // // //       const response = await fetch("http://127.00.0.1:8000/webcam/stop/");
// // // // //       if (!response.ok) throw new Error("Failed to stop webcam");

// // // // //       const data = await response.json();
// // // // //       setWebcamStatus(data.message || "Webcam detection stopped.");
// // // // //       resetAllStates(); // Clear all states after stopping
// // // // //     } catch (error) {
// // // // //       console.error("Webcam stop error:", error);
// // // // //       setWebcamStatus("Failed to stop webcam detection.");
// // // // //     }
// // // // //   };

// // // // //   // Cleanup effect for when the component unmounts
// // // // //   useEffect(() => {
// // // // //       return () => {
// // // // //           if (webcamPollIntervalRef.current) {
// // // // //               clearInterval(webcamPollIntervalRef.current);
// // // // //               // Optionally send stop signal to backend when component unmounts if webcam was active
// // // // //               fetch("http://127.00.0.1:8000/webcam/stop/").catch(e => console.error("Error stopping webcam on unmount:", e));
// // // // //           }
// // // // //       };
// // // // //   }, []);


// // // // //   return (
// // // // //     <div style={styles.dashboardContainer}>
// // // // //       <nav style={styles.navbar}>
// // // // //         <div style={styles.logo}>
// // // // //           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
// // // // //           SkyScan
// // // // //         </div>
// // // // //         <ul style={styles.navList}>
// // // // //           <li><a href="/home" style={styles.navLink}>Home</a></li>
// // // // //           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
// // // // //           <li><a href="/home" style={styles.navLink}>Services</a></li>
// // // // //           <li><a href="/home" style={styles.navLink}>Contact</a></li>
// // // // //           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
// // // // //         </ul>
// // // // //       </nav>

// // // // //       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

// // // // //       <div style={styles.timeBox}>
// // // // //         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
// // // // //         <p style={styles.dateText}>{time.toDateString()}</p>
// // // // //       </div>

// // // // //       <div style={styles.dashboardGrid}>
// // // // //         <div style={{ ...styles.card, ...styles.uploadSection }}>
// // // // //           <UploadCloud size={48} style={styles.uploadIcon} />
// // // // //           <input
// // // // //             type="file"
// // // // //             accept="image/*,video/*"
// // // // //             onChange={handleFileUpload}
// // // // //             style={styles.fileInput}
// // // // //             id="fileInput"
// // // // //           />

// // // // //           <label htmlFor="fileInput" style={styles.uploadLabel}>
// // // // //             Upload Image/Video
// // // // //           </label>

// // // // //           <button
// // // // //             onClick={handleStartWebcam}
// // // // //             style={{
// // // // //               ...styles.uploadLabel,
// // // // //               border: "none",
// // // // //               backgroundColor: "#00a8cc",
// // // // //               color: "white",
// // // // //               marginTop: "10px",
// // // // //               textAlign: "center",
// // // // //             }}
// // // // //           >
// // // // //             Start Webcam Detection
// // // // //           </button>
// // // // //           <button
// // // // //             onClick={handleStopWebcam}
// // // // //             style={{
// // // // //               ...styles.uploadLabel,
// // // // //               border: "none",
// // // // //               backgroundColor: "#cc0000",
// // // // //               color: "white",
// // // // //               marginTop: "10px",
// // // // //               textAlign: "center",
// // // // //             }}
// // // // //           >
// // // // //             Stop Webcam Detection
// // // // //           </button>

// // // // //           {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
// // // // //         </div>

// // // // //         <div style={styles.card}>
// // // // //           <h2 style={styles.cardTitle}>Input</h2>
// // // // //           {/* Dynamically choose between file input or webcam input */}
// // // // //           {webcamInputFrame ? (
// // // // //             <img src={webcamInputFrame} alt="Webcam Input" style={styles.mediaPreview} />
// // // // //           ) : inputFile ? (
// // // // //             <img src={inputFile} alt="File Input" style={styles.mediaPreview} />
// // // // //           ) : (
// // // // //             <p style={styles.placeholderText}>No input uploaded</p>
// // // // //           )}
// // // // //         </div>

// // // // //         <div style={styles.card}>
// // // // //           <h2 style={styles.cardTitle}>Output</h2>
// // // // //           {/* Dynamically choose between file output or webcam output */}
// // // // //           {webcamOutputFrame ? (
// // // // //             <img src={webcamOutputFrame} alt="Webcam Output" style={styles.mediaPreview} />
// // // // //           ) : outputFile ? (
// // // // //             <img src={outputFile} alt="File Output" style={styles.mediaPreview} />
// // // // //           ) : (
// // // // //             <p style={styles.placeholderText}>No output generated</p>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>

// // // // //       <div style={styles.dashboardGrid}>
// // // // //         <div style={styles.card}>
// // // // //           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
// // // // //           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
// // // // //           <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p>

// // // // //           <GaugeChart
// // // // //             id="fps-gauge"
// // // // //             nrOfLevels={30}
// // // // //             percent={Math.min(fps / 60, 1)}
// // // // //             colors={["#ff0000", "#ffa500", "#00ff00"]}
// // // // //             arcWidth={0.3}
// // // // //             textColor="white"
// // // // //             animate={false}
// // // // //             needleColor="#ffffff"
// // // // //             needleBaseColor="#ffffff"
// // // // //           />
// // // // //         </div>
// // // // //         <div style={styles.card}>
// // // // //           <h2 style={styles.cardTitle}>Density Map</h2>
// // // // //           {/* Density map now also points to the webcam output frame if webcam is active */}
// // // // //           {webcamOutputFrame || densityFile ? (
// // // // //             <img src={webcamOutputFrame || densityFile} alt="Density Map" style={styles.mediaPreview} />
// // // // //           ) : (
// // // // //             <p style={styles.placeholderText}>No data</p>
// // // // //           )}
// // // // //         </div>
// // // // //         <div style={styles.card}>
// // // // //           <h2 style={styles.cardTitle}>Optimized Output</h2>
// // // // //           {/* Optimized output also points to the webcam output frame if webcam is active */}
// // // // //           {webcamOutputFrame || optimizedOutputFile ? (
// // // // //             <img src={webcamOutputFrame || optimizedOutputFile} alt="Optimized Output" style={styles.mediaPreview} />
// // // // //           ) : (
// // // // //             <p style={styles.placeholderText}>No output generated</p>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>

// // // // //       <div style={styles.dashboardGrid}>
// // // // //         <div style={styles.card}>
// // // // //           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
// // // // //           {lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // //           {scatterFlowDotsChartData.datasets[0].data.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // //         </div>
// // // // //         <div style={styles.card}>
// // // // //           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
// // // // //           <div style={{ width: "340px", height: "340px" }}>
// // // // //             {pieChartData.labels.length > 0 ? (
// // // // //               <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
// // // // //             ) : (
// // // // //               <p style={{ color: "gray" }}>No data available</p>
// // // // //             )}
// // // // //           </div>
// // // // //         </div>
// // // // //         <div style={styles.card}>
// // // // //           <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
// // // // //           {barChartData.datasets[0].data.some(val => val > 0) ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // //           {scatterCongestionChartData.datasets[0].data.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // const styles = {
// // // // //   navbar: {
// // // // //     display: "flex",
// // // // //     justifyContent: "flex-start",
// // // // //     alignItems: "center",
// // // // //     backgroundColor: "#1e1e2f",
// // // // //     padding: "15px 20px",
// // // // //     position: "fixed",
// // // // //     width: "110%",
// // // // //     left: 0,
// // // // //     top: 0,
// // // // //     zIndex: 1000,
// // // // //     borderTopLeftRadius: "10px",
// // // // //   },

// // // // //   logo: {
// // // // //     display: "flex",
// // // // //     alignItems: "center",
// // // // //     gap: "10px",
// // // // //     color: "white",
// // // // //     fontSize: "24px",
// // // // //     fontWeight: "bold",
// // // // //     marginRight: "auto",
// // // // //   },

// // // // //   logoImage: {
// // // // //     width: "40px",
// // // // //     height: "40px",
// // // // //     borderRadius: "50%",
// // // // //     border: "2px solid white",
// // // // //     objectFit: "cover",
// // // // //   },

// // // // //   navList: {
// // // // //     listStyle: "none",
// // // // //     display: "flex",
// // // // //     gap: "20px",
// // // // //     marginRight: "125px",
// // // // //   },

// // // // //   navItem: {
// // // // //     display: "inline",
// // // // //   },

// // // // //   navLink: {
// // // // //     textDecoration: "none",
// // // // //     color: "white",
// // // // //     fontWeight: "bold",
// // // // //     gap: "30px",
// // // // //   },

// // // // //   dashboardContainer: {
// // // // //     minHeight: "100vh",
// // // // //     backgroundColor: "#1a1a2e",
// // // // //     color: "white",
// // // // //     padding: "20px",
// // // // //     marginTop: "70px",
// // // // //   },

// // // // //   dashboardTitle: {
// // // // //     textAlign: "center",
// // // // //     fontSize: "24px",
// // // // //     fontWeight: "bold",
// // // // //     marginBottom: "20px",
// // // // //   },

// // // // //   timeBox: {
// // // // //     textAlign: "center",
// // // // //     backgroundColor: "#16213e",
// // // // //     padding: "20px",
// // // // //     borderRadius: "10px",
// // // // //     marginBottom: "20px",
// // // // //   },

// // // // //   timeText: {
// // // // //     fontSize: "32px",
// // // // //     fontWeight: "bold",
// // // // //     color: "#00a8cc",
// // // // //   },

// // // // //   dateText: {
// // // // //     fontSize: "18px",
// // // // //     color: "#d1d1d1",
// // // // //   },

// // // // //   dashboardGrid: {
// // // // //     display: "grid",
// // // // //     gridTemplateColumns: "repeat(3, 1fr)",
// // // // //     gap: "20px",
// // // // //     marginBottom: "20px",
// // // // //   },

// // // // //   card: {
// // // // //     backgroundColor: "#16213e",
// // // // //     padding: "20px",
// // // // //     borderRadius: "10px",
// // // // //     textAlign: "center",
// // // // //   },

// // // // //   cardTitle: {
// // // // //     fontSize: "18px",
// // // // //     fontWeight: "bold",
// // // // //     marginBottom: "10px",
// // // // //   },

// // // // //   uploadSection: {
// // // // //     display: "flex",
// // // // //     flexDirection: "column",
// // // // //     alignItems: "center",
// // // // //     justifyContent: "center",
// // // // //   },

// // // // //   uploadIcon: {
// // // // //     color: "#00a8cc",
// // // // //     marginBottom: "10px",
// // // // //   },

// // // // //   uploadLabel: {
// // // // //     backgroundColor: "#00a8cc",
// // // // //     padding: "10px",
// // // // //     borderRadius: "5px",
// // // // //     cursor: "pointer",
// // // // //     width: "fit-content",
// // // // //     display: "block",
// // // // //   },

// // // // //   fileInput: {
// // // // //     display: "none",
// // // // //   },

// // // // //   mediaPreview: {
// // // // //     width: "100%",
// // // // //     borderRadius: "10px",
// // // // //   },

// // // // //   placeholderText: {
// // // // //     color: "gray",
// // // // //   },

// // // // //   vehicleCount: {
// // // // //     fontSize: "24px",
// // // // //     fontWeight: "bold",
// // // // //     color: "#00a8cc",
// // // // //   },

// // // // //   fpsText: {
// // // // //     fontSize: "18px",
// // // // //     fontWeight: "bold",
// // // // //     color: "#ffcd56",
// // // // //   },
// // // // // };
// // // // // export default Dashboard;



// // // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // // import { UploadCloud } from "lucide-react";
// // // // import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
// // // // import "chart.js/auto";
// // // // import GaugeChart from "react-gauge-chart";
// // // // import { Link } from "react-router-dom";
// // // // import logo from "../images/drone1.png";

// // // // const Dashboard = () => {
// // // //   const [inputFile, setInputFile] = useState(null); // For uploaded image preview
// // // //   const [inputVideo, setInputVideo] = useState(null); // For uploaded video preview
// // // //   const [outputFile, setOutputFile] = useState(null); // For processed output image
// // // //   const [outputVideo, setOutputVideo] = useState(null); // For processed output video
// // // //   const [webcamInputUrl, setWebcamInputUrl] = useState(null); // Raw webcam input stream
// // // //   const [optimizedOutputFile, setOptimizedOutputFile] = useState(null);
// // // //   const [densityFile, setDensityFile] = useState(null); // This will still use image if available
// // // //   const [webcamStatus, setWebcamStatus] = useState("");
// // // //   const [time, setTime] = useState(new Date());
// // // //   const [vehicleCount, setVehicleCount] = useState(0);
// // // //   const [fps, setFps] = useState(0);

// // // //   const [showGraph, setShowGraph] = useState(false);
// // // //   const [lineChartData, setLineChartData] = useState({
// // // //     labels: [],
// // // //     datasets: [
// // // //       {
// // // //         label: "Traffic Flow",
// // // //         data: [],
// // // //         borderColor: "blue",
// // // //         backgroundColor: "rgba(0, 0, 255, 0.1)",
// // // //         tension: 0.4,
// // // //       },
// // // //     ],
// // // //   });
// // // //   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
// // // //     labels: [],
// // // //     datasets: [
// // // //       {
// // // //         label: "Congestion Dots",
// // // //         data: [],
// // // //         backgroundColor: "red",
// // // //         pointRadius: 5,
// // // //       },
// // // //     ],
// // // //   });
// // // //   const [barChartData, setBarChartData] = useState({
// // // //     labels: ["Low", "Medium", "High"],
// // // //     datasets: [
// // // //       {
// // // //         label: "Traffic Levels",
// // // //         data: [0, 0, 0],
// // // //         backgroundColor: ["green", "yellow", "red"],
// // // //       },
// // // //     ],
// // // //   });
// // // //   const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
// // // //     labels: [],
// // // //     datasets: [
// // // //       {
// // // //         label: "Congestion Dots",
// // // //         data: [],
// // // //         backgroundColor: "blue",
// // // //         pointRadius: 5,
// // // //       },
// // // //     ],
// // // //   });
// // // //   const [pieChartData, setPieChartData] = useState({
// // // //     labels: [],
// // // //     datasets: [{ data: [], backgroundColor: [] }],
// // // //   });

// // // //   const webcamPollingIntervalRef = useRef(null);

// // // //   useEffect(() => {
// // // //     const timer = setInterval(() => setTime(new Date()), 1000);
// // // //     return () => clearInterval(timer);
// // // //   }, []);

// // // //   const updateChartData = useCallback((data) => {
// // // //     const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

// // // //     setVehicleCount(vehicle_count);
// // // //     setFps(fps);

// // // //     const pieLabels = Object.keys(vehicle_types);
// // // //     const pieCounts = Object.values(vehicle_types);
// // // //     const pieColors = pieLabels.map((_, i) =>
// // // //       `hsl(${i * 60 + 30}, 70%, 50%)`
// // // //     );
// // // //     setPieChartData({
// // // //       labels: pieLabels,
// // // //       datasets: [
// // // //         {
// // // //           data: pieCounts,
// // // //           backgroundColor: pieColors,
// // // //           borderColor: "rgba(255, 255, 255, 0.8)",
// // // //           borderWidth: 1,
// // // //         },
// // // //       ],
// // // //     });

// // // //     // For line chart and scatter flow dots, handle accumulated data
// // // //     setLineChartData(prevData => {
// // // //         const newLabels = [];
// // // //         const newData = [];
// // // //         const maxPoints = 15; // Max points to display on the chart

// // // //         // Combine existing data with new data and slice to max points
// // // //         const combinedTrafficFlowData = [...prevData.datasets[0].data.map((_, i) => ({ time: prevData.labels[i], count: prevData.datasets[0].data[i] })), ...traffic_flow_data];
        
// // // //         combinedTrafficFlowData.slice(-maxPoints).forEach(point => {
// // // //             newLabels.push(point.time);
// // // //             newData.push(point.count);
// // // //         });

// // // //         return {
// // // //             labels: newLabels,
// // // //             datasets: [{ ...prevData.datasets[0], data: newData }],
// // // //         };
// // // //     });

// // // //     setScatterFlowDotsChartData(prevData => {
// // // //         const newScatterData = [];
// // // //         const maxPoints = 20;

// // // //         const combinedScatterData = [...prevData.datasets[0].data, ...traffic_flow_data.map((point, index) => ({ x: prevData.datasets[0].data.length + index, y: point.count }))];
        
// // // //         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

// // // //         return {
// // // //             ...prevData,
// // // //             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
// // // //         };
// // // //     });

// // // //     const lowCount = congestion_data.filter(item => item.level === "Low").length;
// // // //     const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
// // // //     const highCount = congestion_data.filter(item => item.level === "High").length;
    
// // // //     setBarChartData(prevData => ({
// // // //         ...prevData,
// // // //         datasets: [{
// // // //             ...prevData.datasets[0],
// // // //             data: [lowCount, mediumCount, highCount]
// // // //         }]
// // // //     }));

// // // //     setScatterCongestionChartData(prevData => {
// // // //         const newScatterData = [];
// // // //         const maxPoints = 30;

// // // //         const combinedScatterData = [...prevData.datasets[0].data, ...congestion_data.map(item => {
// // // //             let xValue;
// // // //             if (item.level === "Low") xValue = 1;
// // // //             else if (item.level === "Medium") xValue = 2;
// // // //             else xValue = 3;
// // // //             return { x: xValue + (Math.random() - 0.5) * 0.5, y: item.count + (Math.random() - 0.5) * 5 };
// // // //         })];
        
// // // //         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

// // // //         return {
// // // //             ...prevData,
// // // //             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
// // // //         };
// // // //     });

// // // //     setShowGraph(true);
// // // //   }, []);

// // // //   const resetAllStates = useCallback(() => {
// // // //     setInputFile(null);
// // // //     setInputVideo(null);
// // // //     setOutputFile(null);
// // // //     setOutputVideo(null);
// // // //     setWebcamInputUrl(null); // Crucial to reset this
// // // //     setOptimizedOutputFile(null);
// // // //     setDensityFile(null);
// // // //     setVehicleCount(0);
// // // //     setFps(0);
// // // //     setShowGraph(false);
// // // //     setWebcamStatus("");
// // // //     setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
// // // //     setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
// // // //     setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
// // // //     setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
// // // //     setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });
// // // //   }, []);

// // // //   const handleFileUpload = async (event) => {
// // // //     // Stop any ongoing webcam process
// // // //     if (webcamPollingIntervalRef.current) {
// // // //         clearInterval(webcamPollingIntervalRef.current);
// // // //         webcamPollingIntervalRef.current = null;
// // // //     }
// // // //     // Always attempt to stop the backend webcam when a new file is uploaded
// // // //     await fetch("http://127.0.0.1:8000/webcam/stop/");
// // // //     resetAllStates(); // Clear previous states

// // // //     const file = event.target.files[0];
// // // //     if (!file) return;

// // // //     const formData = new FormData();
// // // //     formData.append("file", file);

// // // //     const isVideo = file.type.startsWith('video/');

// // // //     try {
// // // //         // Display input file/video immediately
// // // //         if (isVideo) {
// // // //             setInputVideo(URL.createObjectURL(file));
// // // //         } else {
// // // //             setInputFile(URL.createObjectURL(file));
// // // //         }

// // // //         const response = await fetch("http://127.0.0.1:8000/predict/", {
// // // //             method: "POST",
// // // //             body: formData,
// // // //         });

// // // //         if (!response.ok) {
// // // //             const errorText = await response.text();
// // // //             throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
// // // //         }

// // // //         const data = await response.json();
        
// // // //         // Fetch the output media based on type
// // // //         const outputMediaResponse = await fetch(
// // // //           `http://127.0.0.1:8000/get_media/?path=${data.output_media_path}`
// // // //         );
// // // //         if (!outputMediaResponse.ok) {
// // // //           throw new Error(`Failed to fetch output media: ${outputMediaResponse.status}`);
// // // //         }
// // // //         const outputMediaBlob = await outputMediaResponse.blob();
// // // //         const outputMediaUrl = URL.createObjectURL(outputMediaBlob);

// // // //         if (data.media_type === "video") {
// // // //             setOutputVideo(outputMediaUrl);
// // // //             // For video, density and optimized output will display the first frame or a representative frame
// // // //             // For simplicity, we'll set it to the output video itself. Frontend can show a poster image.
// // // //             setOptimizedOutputFile(outputMediaUrl);
// // // //             setDensityFile(outputMediaUrl);
// // // //         } else { // image
// // // //             setOutputFile(outputMediaUrl);
// // // //             setOptimizedOutputFile(outputMediaUrl);
// // // //             setDensityFile(outputMediaUrl);
// // // //         }

// // // //         updateChartData(data); // Update charts with fetched data

// // // //     } catch (error) {
// // // //         console.error("File processing error:", error);
// // // //         alert(`Error processing file: ${error.message}`);
// // // //         resetAllStates(); // Reset on error
// // // //     }
// // // //   };

// // // //   const handleStartWebcam = async () => {
// // // //     // Stop any existing webcam polling or file processing first
// // // //     if (webcamPollingIntervalRef.current) {
// // // //         clearInterval(webcamPollingIntervalRef.current);
// // // //         webcamPollingIntervalRef.current = null;
// // // //     }
// // // //     await fetch("http://127.0.0.1:8000/webcam/stop/"); // Ensure backend is stopped

// // // //     resetAllStates(); // Clear all previous states before starting webcam
    
// // // //     // Set webcam input URL to the streaming endpoint IMMEDIATELY
// // // //     setWebcamInputUrl("http://127.0.0.1:8000/webcam/input_stream/");

// // // //     try {
// // // //       const response = await fetch("http://127.0.0.1:8000/webcam/start/");
// // // //       if (!response.ok) {
// // // //         const errorText = await response.text();
// // // //         throw new Error(`Failed to start webcam backend process: ${errorText}`);
// // // //       }

// // // //       const data = await response.json();
// // // //       setWebcamStatus(data.message || "Webcam detection started.");

// // // //       // Start polling for webcam detection updates (charts and processed output image)
// // // //       webcamPollingIntervalRef.current = setInterval(async () => {
// // // //         try {
// // // //           const statusResponse = await fetch("http://127.0.0.1:8000/webcam/status/");
// // // //           if (!statusResponse.ok) {
// // // //             console.error("Failed to fetch webcam status. Stopping polling.");
// // // //             clearInterval(webcamPollingIntervalRef.current);
// // // //             webcamPollingIntervalRef.current = null;
// // // //             setWebcamInputUrl(null); // Clear webcam input stream
// // // //             setWebcamStatus("Webcam polling failed or stopped unexpectedly.");
// // // //             return;
// // // //           }
// // // //           const statusData = await statusResponse.json();

// // // //           if (statusData.running) {
// // // //             // Update processed output image if available
// // // //             if (statusData.output_image_path) {
// // // //                 // Append a timestamp to the URL to force browser to reload the image
// // // //                 const imageUrl = `http://127.0.0.1:8000/get_media/?path=${statusData.output_image_path}&t=${new Date().getTime()}`;
// // // //                 setOutputFile(imageUrl);
// // // //                 setOptimizedOutputFile(imageUrl);
// // // //                 setDensityFile(imageUrl);
// // // //             }
// // // //             // Update charts and stats
// // // //             updateChartData(statusData);
// // // //           } else {
// // // //             setWebcamStatus("Webcam detection stopped by backend.");
// // // //             clearInterval(webcamPollingIntervalRef.current);
// // // //             webcamPollingIntervalRef.current = null;
// // // //             setWebcamInputUrl(null); // Clear webcam input stream
// // // //             // Clear other related states for webcam
// // // //             setOutputFile(null);
// // // //             setOptimizedOutputFile(null);
// // // //             setDensityFile(null);
// // // //           }

// // // //         } catch (pollError) {
// // // //           console.error("Error during webcam status polling:", pollError);
// // // //           clearInterval(webcamPollingIntervalRef.current);
// // // //           webcamPollingIntervalRef.current = null;
// // // //           setWebcamInputUrl(null); // Clear webcam input stream
// // // //           setWebcamStatus("Webcam polling encountered an error.");
// // // //         }
// // // //       }, 200); // Poll more frequently for output updates (e.g., every 200ms)

// // // //     } catch (error) {
// // // //       console.error("Webcam start error:", error);
// // // //       setWebcamStatus("Failed to start webcam detection: " + error.message);
// // // //       setWebcamInputUrl(null); // Clear webcam input stream on error
// // // //       resetAllStates(); // Ensure all states are reset if webcam fails to start
// // // //     }
// // // //   };

// // // //   const handleStopWebcam = async () => {
// // // //     try {
// // // //       const response = await fetch("http://127.0.0.1:8000/webcam/stop/");
// // // //       if (!response.ok) {
// // // //         const errorText = await response.text();
// // // //         throw new Error(`Failed to stop webcam: ${errorText}`);
// // // //       }

// // // //       const data = await response.json();
// // // //       setWebcamStatus(data.message || "Webcam detection stopped.");

// // // //       if (webcamPollingIntervalRef.current) {
// // // //         clearInterval(webcamPollingIntervalRef.current);
// // // //         webcamPollingIntervalRef.current = null;
// // // //       }
// // // //       resetAllStates(); // Clear all states on stop
// // // //     } catch (error) {
// // // //       console.error("Webcam stop error:", error);
// // // //       setWebcamStatus("Failed to stop webcam detection: " + error.message);
// // // //     }
// // // //   };


// // // //   return (
// // // //     <div style={styles.dashboardContainer}>
// // // //       <nav style={styles.navbar}>
// // // //         <div style={styles.logo}>
// // // //           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
// // // //           SkyScan
// // // //         </div>
// // // //         <ul style={styles.navList}>
// // // //           <li><a href="/home" style={styles.navLink}>Home</a></li>
// // // //           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
// // // //           <li><a href="/home" style={styles.navLink}>Services</a></li>
// // // //           <li><a href="/home" style={styles.navLink}>Contact</a></li>
// // // //           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
// // // //         </ul>
// // // //       </nav>

// // // //       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

// // // //       <div style={styles.timeBox}>
// // // //         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
// // // //         <p style={styles.dateText}>{time.toDateString()}</p>
// // // //       </div>

// // // //       <div style={styles.dashboardGrid}>
// // // //         <div style={{ ...styles.card, ...styles.uploadSection }}>
// // // //           <UploadCloud size={48} style={styles.uploadIcon} />
// // // //           {/* Hidden file input */}
// // // //           <input
// // // //             type="file"
// // // //             accept="image/*,video/*" // Accept both image and video
// // // //             onChange={handleFileUpload}
// // // //             style={styles.fileInput}
// // // //             id="fileInput"
// // // //           />

// // // //           {/* Styled Upload Label */}
// // // //           <label htmlFor="fileInput" style={styles.uploadLabel}>
// // // //             Upload Image/Video
// // // //           </label>

// // // //           {/* Styled Webcam Buttons */}
// // // //           <button
// // // //             onClick={handleStartWebcam}
// // // //             style={{
// // // //               ...styles.uploadLabel,
// // // //               border: "none",
// // // //               backgroundColor: "#00a8cc",
// // // //               color: "white",
// // // //               marginTop: "10px",
// // // //               textAlign: "center",
// // // //             }}
// // // //           >
// // // //             Start Webcam Detection
// // // //           </button>
// // // //           <button
// // // //             onClick={handleStopWebcam}
// // // //             style={{
// // // //               ...styles.uploadLabel,
// // // //               border: "none",
// // // //               backgroundColor: "#cc0000",
// // // //               color: "white",
// // // //               marginTop: "10px",
// // // //               textAlign: "center",
// // // //             }}
// // // //           >
// // // //             Stop Webcam Detection
// // // //           </button>

// // // //           {/* Status Display */}
// // // //           {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
// // // //         </div>

// // // //         <div style={styles.card}>
// // // //           <h2 style={styles.cardTitle}>Input</h2>
// // // //           {/* Conditional rendering for webcam stream, uploaded video, or uploaded image */}
// // // //           {webcamInputUrl ? (
// // // //                 // Use a key to force re-render the image if the URL changes (e.g., webcam restarts)
// // // //             <img src={webcamInputUrl} alt="Webcam Input Stream" style={styles.mediaPreview} key={webcamInputUrl} />
// // // //           ) : inputVideo ? (
// // // //             <video src={inputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// // // //           ) : inputFile ? (
// // // //             <img src={inputFile} alt="Uploaded Input" style={styles.mediaPreview} />
// // // //           ) : (
// // // //             <p style={styles.placeholderText}>No input selected</p>
// // // //           )}
// // // //         </div>

// // // //         <div style={styles.card}>
// // // //           <h2 style={styles.cardTitle}>Output</h2>
// // // //           {outputVideo ? (
// // // //             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// // // //           ) : outputFile ? (
// // // //                 // Use a key here too for live updates of the processed image
// // // //             <img src={outputFile} alt="Output" style={styles.mediaPreview} key={outputFile} />
// // // //           ) : (
// // // //             <p style={styles.placeholderText}>No output generated</p>
// // // //           )}
// // // //         </div>
// // // //       </div>

// // // //       <div style={styles.dashboardGrid}>
// // // //         <div style={styles.card}>
// // // //           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
// // // //           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
// // // //           <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p>

// // // //           <GaugeChart
// // // //             id="fps-gauge"
// // // //             nrOfLevels={30}
// // // //             percent={Math.min(fps / 60, 1)}
// // // //             colors={["#ff0000", "#ffa500", "#00ff00"]}
// // // //             arcWidth={0.3}
// // // //             textColor="white"
// // // //             animate={false}
// // // //             needleColor="#ffffff"
// // // //             needleBaseColor="#ffffff"
// // // //           />
// // // //         </div>
// // // //         <div style={styles.card}>
// // // //           <h2 style={styles.cardTitle}>Density Map</h2>
// // // //           {/* Density map will just show the processed output (image/video poster) for simplicity */}
// // // //           {outputVideo ? (
// // // //             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// // // //           ) : densityFile ? (
// // // //             <img src={densityFile} alt="Density Map" style={styles.mediaPreview} key={densityFile} />
// // // //           ) : (
// // // //             <p style={styles.placeholderText}>No data</p>
// // // //           )}
// // // //         </div>
// // // //         <div style={styles.card}>
// // // //           <h2 style={styles.cardTitle}>Optimized Output</h2>
// // // //           {/* Optimized output will just show the processed output (image/video poster) for simplicity */}
// // // //           {outputVideo ? (
// // // //             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// // // //           ) : optimizedOutputFile ? (
// // // //             <img src={optimizedOutputFile} alt="Optimized Output" style={styles.mediaPreview} key={optimizedOutputFile} />
// // // //           ) : (
// // // //             <p style={styles.placeholderText}>No output generated</p>
// // // //           )}
// // // //         </div>
// // // //       </div>

// // // //       <div style={styles.dashboardGrid}>
// // // //         <div style={styles.card}>
// // // //           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
// // // //           {lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // //           {scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // //         </div>
// // // //         <div style={styles.card}>
// // // //           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
// // // //           <div style={{ width: "340px", height: "340px" }}>
// // // //             {pieChartData.labels.length > 0 ? (
// // // //               <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
// // // //             ) : (
// // // //               <p style={{ color: "gray" }}>No data available</p>
// // // //             )}
// // // //           </div>
// // // //         </div>
// // // //         <div style={styles.card}>
// // // //           <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
// // // //           {barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // //           {scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // const styles = {
// // // //     navbar: {
// // // //       display: "flex",
// // // //       justifyContent: "flex-start",
// // // //       alignItems: "center",
// // // //       backgroundColor: "#1e1e2f",
// // // //       padding: "15px 20px",
// // // //       position: "fixed",
// // // //       width: "110%",
// // // //       left: 0,
// // // //       top: 0,
// // // //       zIndex: 1000,
// // // //       borderTopLeftRadius: "10px",
// // // //     },
    
// // // //     logo: {
// // // //       display: "flex",
// // // //       alignItems: "center",
// // // //       gap: "10px",
// // // //       color: "white",
// // // //       fontSize: "24px",
// // // //       fontWeight: "bold",
// // // //       marginRight: "auto",
// // // //     },
    
// // // //     logoImage: {
// // // //       width: "40px",
// // // //       height: "40px",
// // // //       borderRadius: "50%",
// // // //       border: "2px solid white",
// // // //       objectFit: "cover",
// // // //     },
    
// // // //     navList: {
// // // //       listStyle: "none",
// // // //       display: "flex",
// // // //       gap: "20px",
// // // //       marginRight: "125px",
// // // //     },
    
// // // //     navItem: {
// // // //       display: "inline",
// // // //     },
    
// // // //     navLink: {
// // // //       textDecoration: "none",
// // // //       color: "white",
// // // //       fontWeight: "bold",
// // // //       gap: "30px",
// // // //     },
    
// // // //     dashboardContainer: {
// // // //       minHeight: "100vh",
// // // //       backgroundColor: "#1a1a2e",
// // // //       color: "white",
// // // //       padding: "20px",
// // // //       marginTop: "70px",
// // // //     },
    
// // // //     dashboardTitle: {
// // // //       textAlign: "center",
// // // //       fontSize: "24px",
// // // //       fontWeight: "bold",
// // // //       marginBottom: "20px",
// // // //     },
    
// // // //     timeBox: {
// // // //       textAlign: "center",
// // // //       backgroundColor: "#16213e",
// // // //       padding: "20px",
// // // //       borderRadius: "10px",
// // // //       marginBottom: "20px",
// // // //     },
    
// // // //     timeText: {
// // // //       fontSize: "32px",
// // // //       fontWeight: "bold",
// // // //       color: "#00a8cc",
// // // //     },
    
// // // //     dateText: {
// // // //       fontSize: "18px",
// // // //       color: "#d1d1d1",
// // // //     },
    
// // // //     dashboardGrid: {
// // // //       display: "grid",
// // // //       gridTemplateColumns: "repeat(3, 1fr)",
// // // //       gap: "20px",
// // // //       marginBottom: "20px",
// // // //     },
    
// // // //     card: {
// // // //       backgroundColor: "#16213e",
// // // //       padding: "20px",
// // // //       borderRadius: "10px",
// // // //       textAlign: "center",
// // // //     },
    
// // // //     cardTitle: {
// // // //       fontSize: "18px",
// // // //       fontWeight: "bold",
// // // //       marginBottom: "10px",
// // // //     },
    
// // // //     uploadSection: {
// // // //       display: "flex",
// // // //       flexDirection: "column",
// // // //       alignItems: "center",
// // // //       justifyContent: "center",
// // // //     },
    
// // // //     uploadIcon: {
// // // //       color: "#00a8cc",
// // // //       marginBottom: "10px",
// // // //     },
    
// // // //     uploadLabel: {
// // // //       backgroundColor: "#00a8cc",
// // // //       padding: "10px",
// // // //       borderRadius: "5px",
// // // //       cursor: "pointer",
// // // //       width: "fit-content",
// // // //       display: "block",
// // // //     },
    
// // // //     fileInput: {
// // // //       display: "none",
// // // //     },
    
// // // //     mediaPreview: {
// // // //       width: "100%",
// // // //       borderRadius: "10px",
// // // //     },
    
// // // //     placeholderText: {
// // // //       color: "gray",
// // // //     },
    
// // // //     vehicleCount: {
// // // //       fontSize: "24px",
// // // //       fontWeight: "bold",
// // // //       color: "#00a8cc",
// // // //     },
    
// // // //     fpsText: {
// // // //       fontSize: "18px",
// // // //       fontWeight: "bold",
// // // //       color: "#ffcd56",
// // // //     },
// // // //   };
// // // // export default Dashboard;




// // // import React, { useState, useEffect, useCallback, useRef } from "react";
// // // import { UploadCloud } from "lucide-react";
// // // import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
// // // import "chart.js/auto";
// // // import GaugeChart from "react-gauge-chart";
// // // import { Link } from "react-router-dom";
// // // import logo from "../images/drone1.png";

// // // const Dashboard = () => {
// // //   const [inputFile, setInputFile] = useState(null); // For uploaded image preview
// // //   const [inputVideo, setInputVideo] = useState(null); // For uploaded video preview
// // //   const [outputFile, setOutputFile] = useState(null); // NOW used for output stream URL, not static file
// // //   const [outputVideo, setOutputVideo] = useState(null); // For processed output video
// // //   const [webcamInputUrl, setWebcamInputUrl] = useState(null); // Raw webcam input stream URL
// // //   const [optimizedOutputFile, setOptimizedOutputFile] = useState(null); // Will also point to output stream
// // //   const [densityFile, setDensityFile] = useState(null); // Will also point to output stream
// // //   const [webcamStatus, setWebcamStatus] = useState("");
// // //   const [time, setTime] = useState(new Date());
// // //   const [vehicleCount, setVehicleCount] = useState(0);
// // //   const [fps, setFps] = useState(0);

// // //   const [showGraph, setShowGraph] = useState(false);
// // //   const [lineChartData, setLineChartData] = useState({
// // //     labels: [],
// // //     datasets: [
// // //       {
// // //         label: "Traffic Flow",
// // //         data: [],
// // //         borderColor: "blue",
// // //         backgroundColor: "rgba(0, 0, 255, 0.1)",
// // //         tension: 0.4,
// // //       },
// // //     ],
// // //   });
// // //   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
// // //     labels: [],
// // //     datasets: [
// // //       {
// // //         label: "Congestion Dots",
// // //         data: [],
// // //         backgroundColor: "red",
// // //         pointRadius: 5,
// // //       },
// // //     ],
// // //   });
// // //   const [barChartData, setBarChartData] = useState({
// // //     labels: ["Low", "Medium", "High"],
// // //     datasets: [
// // //       {
// // //         label: "Traffic Levels",
// // //         data: [0, 0, 0],
// // //         backgroundColor: ["green", "yellow", "red"],
// // //       },
// // //     ],
// // //   });
// // //   const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
// // //     labels: [],
// // //     datasets: [
// // //       {
// // //         label: "Congestion Dots",
// // //         data: [],
// // //         backgroundColor: "blue",
// // //         pointRadius: 5,
// // //       },
// // //     ],
// // //   });
// // //   const [pieChartData, setPieChartData] = useState({
// // //     labels: [],
// // //     datasets: [{ data: [], backgroundColor: [] }],
// // //   });

// // //   const webcamPollingIntervalRef = useRef(null);

// // //   useEffect(() => {
// // //     const timer = setInterval(() => setTime(new Date()), 1000);
// // //     return () => clearInterval(timer);
// // //   }, []);

// // //   const updateChartData = useCallback((data) => {
// // //     const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

// // //     setVehicleCount(vehicle_count);
// // //     setFps(fps);

// // //     const pieLabels = Object.keys(vehicle_types);
// // //     const pieCounts = Object.values(vehicle_types);
// // //     const pieColors = pieLabels.map((_, i) =>
// // //       `hsl(${i * 60 + 30}, 70%, 50%)`
// // //     );
// // //     setPieChartData({
// // //       labels: pieLabels,
// // //       datasets: [
// // //         {
// // //           data: pieCounts,
// // //           backgroundColor: pieColors,
// // //           borderColor: "rgba(255, 255, 255, 0.8)",
// // //           borderWidth: 1,
// // //         },
// // //       ],
// // //     });

// // //     setLineChartData(prevData => {
// // //         const newLabels = [];
// // //         const newData = [];
// // //         const maxPoints = 15;

// // //         const combinedTrafficFlowData = [...prevData.datasets[0].data.map((_, i) => ({ time: prevData.labels[i], count: prevData.datasets[0].data[i] })), ...traffic_flow_data];
        
// // //         combinedTrafficFlowData.slice(-maxPoints).forEach(point => {
// // //             newLabels.push(point.time);
// // //             newData.push(point.count);
// // //         });

// // //         return {
// // //             labels: newLabels,
// // //             datasets: [{ ...prevData.datasets[0], data: newData }],
// // //         };
// // //     });

// // //     setScatterFlowDotsChartData(prevData => {
// // //         const newScatterData = [];
// // //         const maxPoints = 20;

// // //         const combinedScatterData = [...prevData.datasets[0].data, ...traffic_flow_data.map((point, index) => ({ x: prevData.datasets[0].data.length + index, y: point.count }))];
        
// // //         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

// // //         return {
// // //             ...prevData,
// // //             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
// // //         };
// // //     });

// // //     const lowCount = congestion_data.filter(item => item.level === "Low").length;
// // //     const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
// // //     const highCount = congestion_data.filter(item => item.level === "High").length;
    
// // //     setBarChartData(prevData => ({
// // //         ...prevData,
// // //         datasets: [{
// // //             ...prevData.datasets[0],
// // //             data: [lowCount, mediumCount, highCount]
// // //         }]
// // //     }));

// // //     setScatterCongestionChartData(prevData => {
// // //         const newScatterData = [];
// // //         const maxPoints = 30;

// // //         const combinedScatterData = [...prevData.datasets[0].data, ...congestion_data.map(item => {
// // //             let xValue;
// // //             if (item.level === "Low") xValue = 1;
// // //             else if (item.level === "Medium") xValue = 2;
// // //             else xValue = 3;
// // //             return { x: xValue + (Math.random() - 0.5) * 0.5, y: item.count + (Math.random() - 0.5) * 5 };
// // //         })];
        
// // //         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

// // //         return {
// // //             ...prevData,
// // //             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
// // //         };
// // //     });

// // //     setShowGraph(true);
// // //   }, []);

// // //   const resetAllStates = useCallback(() => {
// // //     setInputFile(null);
// // //     setInputVideo(null);
// // //     setOutputFile(null); // Will now clear stream URL
// // //     setOutputVideo(null);
// // //     setWebcamInputUrl(null);
// // //     setOptimizedOutputFile(null);
// // //     setDensityFile(null);
// // //     setVehicleCount(0);
// // //     setFps(0);
// // //     setShowGraph(false);
// // //     setWebcamStatus("");
// // //     setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
// // //     setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
// // //     setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
// // //     setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
// // //     setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });
// // //   }, []);

// // //   const handleFileUpload = async (event) => {
// // //     // Stop any ongoing webcam process
// // //     if (webcamPollingIntervalRef.current) {
// // //         clearInterval(webcamPollingIntervalRef.current);
// // //         webcamPollingIntervalRef.current = null;
// // //     }
// // //     // Always attempt to stop the backend webcam when a new file is uploaded
// // //     await fetch("http://127.0.0.1:8000/webcam/stop/");
// // //     resetAllStates(); // Clear previous states

// // //     const file = event.target.files[0];
// // //     if (!file) return;

// // //     const formData = new FormData();
// // //     formData.append("file", file);

// // //     const isVideo = file.type.startsWith('video/');

// // //     try {
// // //         // Display input file/video immediately
// // //         if (isVideo) {
// // //             setInputVideo(URL.createObjectURL(file));
// // //         } else {
// // //             setInputFile(URL.createObjectURL(file));
// // //         }

// // //         const response = await fetch("http://127.0.0.1:8000/predict/", {
// // //             method: "POST",
// // //             body: formData,
// // //         });

// // //         if (!response.ok) {
// // //             const errorText = await response.text();
// // //             throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
// // //         }

// // //         const data = await response.json();
        
// // //         // Fetch the output media based on type
// // //         const outputMediaResponse = await fetch(
// // //           `http://127.0.0.1:8000/get_media/?path=${data.output_media_path}`
// // //         );
// // //         if (!outputMediaResponse.ok) {
// // //           throw new Error(`Failed to fetch output media: ${outputMediaResponse.status}`);
// // //         }
// // //         const outputMediaBlob = await outputMediaResponse.blob();
// // //         const outputMediaUrl = URL.createObjectURL(outputMediaBlob);

// // //         if (data.media_type === "video") {
// // //             setOutputVideo(outputMediaUrl);
// // //             setOptimizedOutputFile(outputMediaUrl);
// // //             setDensityFile(outputMediaUrl);
// // //         } else { // image
// // //             setOutputFile(outputMediaUrl);
// // //             setOptimizedOutputFile(outputMediaUrl);
// // //             setDensityFile(outputMediaUrl);
// // //         }

// // //         updateChartData(data); // Update charts with fetched data

// // //     } catch (error) {
// // //         console.error("File processing error:", error);
// // //         alert(`Error processing file: ${error.message}`);
// // //         resetAllStates(); // Reset on error
// // //     }
// // //   };

// // //   const handleStartWebcam = async () => {
// // //     // Stop any existing webcam polling or file processing first
// // //     if (webcamPollingIntervalRef.current) {
// // //         clearInterval(webcamPollingIntervalRef.current);
// // //         webcamPollingIntervalRef.current = null;
// // //     }
// // //     await fetch("http://127.0.0.1:8000/webcam/stop/"); // Ensure backend is stopped
    
// // //     resetAllStates(); // Clear all previous states before starting webcam
    
// // //     // Set webcam input URL to the streaming endpoint IMMEDIATELY
// // //     const inputVideoStreamUrl = "http://127.0.0.1:8000/webcam/input_stream/";
// // //     setWebcamInputUrl(inputVideoStreamUrl);

// // //     // Set the output stream URL immediately
// // //     const outputVideoStreamUrl = "http://127.0.0.1:8000/webcam/output_stream/";
// // //     setOutputFile(outputVideoStreamUrl); // Repurpose outputFile for the stream
// // //     setOptimizedOutputFile(outputVideoStreamUrl);
// // //     setDensityFile(outputVideoStreamUrl);

// // //     try {
// // //       const response = await fetch("http://127.0.0.1:8000/webcam/start/");
// // //       if (!response.ok) {
// // //         const errorText = await response.text();
// // //         throw new Error(`Failed to start webcam backend process: ${errorText}`);
// // //       }

// // //       const data = await response.json();
// // //       setWebcamStatus(data.message || "Webcam detection started.");

// // //       // Start polling for webcam detection updates (charts and stats ONLY)
// // //       webcamPollingIntervalRef.current = setInterval(async () => {
// // //         try {
// // //           const statusResponse = await fetch("http://127.0.0.1:8000/webcam/status/");
// // //           if (!statusResponse.ok) {
// // //             console.error("Failed to fetch webcam status. Stopping polling.");
// // //             clearInterval(webcamPollingIntervalRef.current);
// // //             webcamPollingIntervalRef.current = null;
// // //             // No need to clear webcamInputUrl or outputFile here, streams might still run
// // //             setWebcamStatus("Webcam polling failed or stopped unexpectedly.");
// // //             return;
// // //           }
// // //           const statusData = await statusResponse.json();

// // //           if (statusData.running) {
// // //             // Update charts and stats, images are handled by stream
// // //             updateChartData(statusData);
// // //           } else {
// // //             setWebcamStatus("Webcam detection stopped by backend.");
// // //             clearInterval(webcamPollingIntervalRef.current);
// // //             webcamPollingIntervalRef.current = null;
// // //             resetAllStates(); // Clear all states if backend reports stopped
// // //           }

// // //         } catch (pollError) {
// // //           console.error("Error during webcam status polling:", pollError);
// // //           clearInterval(webcamPollingIntervalRef.current);
// // //           webcamPollingIntervalRef.current = null;
// // //           setWebcamStatus("Webcam polling encountered an error.");
// // //           resetAllStates(); // Clear all states on polling error
// // //         }
// // //       }, 10000); // Poll for chart data every 10 seconds

// // //     } catch (error) {
// // //       console.error("Webcam start error:", error);
// // //       setWebcamStatus("Failed to start webcam detection: " + error.message);
// // //       resetAllStates(); // Ensure all states are reset if webcam fails to start
// // //     }
// // //   };

// // //   const handleStopWebcam = async () => {
// // //     try {
// // //       const response = await fetch("http://127.0.0.1:8000/webcam/stop/");
// // //       if (!response.ok) {
// // //         const errorText = await response.text();
// // //         throw new Error(`Failed to stop webcam: ${errorText}`);
// // //       }

// // //       const data = await response.json();
// // //       setWebcamStatus(data.message || "Webcam detection stopped.");

// // //       if (webcamPollingIntervalRef.current) {
// // //         clearInterval(webcamPollingIntervalRef.current);
// // //         webcamPollingIntervalRef.current = null;
// // //       }
// // //       resetAllStates(); // Clear all states on stop
// // //     } catch (error) {
// // //       console.error("Webcam stop error:", error);
// // //       setWebcamStatus("Failed to stop webcam detection: " + error.message);
// // //     }
// // //   };


// // //   return (
// // //     <div style={styles.dashboardContainer}>
// // //       <nav style={styles.navbar}>
// // //         <div style={styles.logo}>
// // //           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
// // //           SkyScan
// // //         </div>
// // //         <ul style={styles.navList}>
// // //           <li><a href="/home" style={styles.navLink}>Home</a></li>
// // //           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
// // //           <li><a href="/home" style={styles.navLink}>Services</a></li>
// // //           <li><a href="/home" style={styles.navLink}>Contact</a></li>
// // //           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
// // //         </ul>
// // //       </nav>

// // //       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

// // //       <div style={styles.timeBox}>
// // //         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
// // //         <p style={styles.dateText}>{time.toDateString()}</p>
// // //       </div>

// // //       <div style={styles.dashboardGrid}>
// // //         <div style={{ ...styles.card, ...styles.uploadSection }}>
// // //           <UploadCloud size={48} style={styles.uploadIcon} />
// // //           <input
// // //             type="file"
// // //             accept="image/*,video/*"
// // //             onChange={handleFileUpload}
// // //             style={styles.fileInput}
// // //             id="fileInput"
// // //           />

// // //           <label htmlFor="fileInput" style={styles.uploadLabel}>
// // //             Upload Image/Video
// // //           </label>

// // //           <button
// // //             onClick={handleStartWebcam}
// // //             style={{
// // //               ...styles.uploadLabel,
// // //               border: "none",
// // //               backgroundColor: "#00a8cc",
// // //               color: "white",
// // //               marginTop: "10px",
// // //               textAlign: "center",
// // //             }}
// // //           >
// // //             Start Webcam Detection
// // //           </button>
// // //           <button
// // //             onClick={handleStopWebcam}
// // //             style={{
// // //               ...styles.uploadLabel,
// // //               border: "none",
// // //               backgroundColor: "#cc0000",
// // //               color: "white",
// // //               marginTop: "10px",
// // //               textAlign: "center",
// // //             }}
// // //           >
// // //             Stop Webcam Detection
// // //           </button>

// // //           {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
// // //         </div>

// // //         <div style={styles.card}>
// // //           <h2 style={styles.cardTitle}>Input</h2>
// // //           {webcamInputUrl ? (
// // //                 // For a live stream, the key is often not needed, as the browser handles the stream
// // //                 // However, adding a key tied to the URL *might* help re-initiate if stream drops and reconnects
// // //             <img src={webcamInputUrl} alt="Webcam Input Stream" style={styles.mediaPreview} key={webcamInputUrl} />
// // //           ) : inputVideo ? (
// // //             <video src={inputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// // //           ) : inputFile ? (
// // //             <img src={inputFile} alt="Uploaded Input" style={styles.mediaPreview} />
// // //           ) : (
// // //             <p style={styles.placeholderText}>No input selected</p>
// // //           )}
// // //         </div>

// // //         <div style={styles.card}>
// // //           <h2 style={styles.cardTitle}>Output</h2>
// // //           {outputVideo ? ( // This is for uploaded video processing output
// // //             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// // //           ) : outputFile ? ( // This now handles the webcam output stream
// // //             <img src={outputFile} alt="Webcam Output Stream" style={styles.mediaPreview} key={outputFile} />
// // //           ) : (
// // //             <p style={styles.placeholderText}>No output generated</p>
// // //           )}
// // //         </div>
// // //       </div>

// // //       <div style={styles.dashboardGrid}>
// // //         <div style={styles.card}>
// // //           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
// // //           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
// // //           <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p>

// // //           <GaugeChart
// // //             id="fps-gauge"
// // //             nrOfLevels={30}
// // //             percent={Math.min(fps / 60, 1)}
// // //             colors={["#ff0000", "#ffa500", "#00ff00"]}
// // //             arcWidth={0.3}
// // //             textColor="white"
// // //             animate={false}
// // //             needleColor="#ffffff"
// // //             needleBaseColor="#ffffff"
// // //           />
// // //         </div>
// // //         <div style={styles.card}>
// // //           <h2 style={styles.cardTitle}>Density Map</h2>
// // //           {/* Density map will now show the processed output stream directly during webcam */}
// // //           {outputVideo ? (
// // //             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// // //           ) : densityFile ? (
// // //             <img src={densityFile} alt="Density Map" style={styles.mediaPreview} key={densityFile} />
// // //           ) : (
// // //             <p style={styles.placeholderText}>No data</p>
// // //           )}
// // //         </div>
// // //         <div style={styles.card}>
// // //           <h2 style={styles.cardTitle}>Optimized Output</h2>
// // //           {/* Optimized output will now show the processed output stream directly during webcam */}
// // //           {outputVideo ? (
// // //             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// // //           ) : optimizedOutputFile ? (
// // //             <img src={optimizedOutputFile} alt="Optimized Output" style={styles.mediaPreview} key={optimizedOutputFile} />
// // //           ) : (
// // //             <p style={styles.placeholderText}>No output generated</p>
// // //           )}
// // //         </div>
// // //       </div>

// // //       <div style={styles.dashboardGrid}>
// // //         <div style={styles.card}>
// // //           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
// // //           {lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // //           {scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // //         </div>
// // //         <div style={styles.card}>
// // //           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
// // //           <div style={{ width: "340px", height: "340px" }}>
// // //             {pieChartData.labels.length > 0 ? (
// // //               <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
// // //             ) : (
// // //               <p style={{ color: "gray" }}>No data available</p>
// // //             )}
// // //           </div>
// // //         </div>
// // //         <div style={styles.card}>
// // //           <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
// // //           {barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // //           {scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // const styles = {
// // //     navbar: {
// // //       display: "flex",
// // //       justifyContent: "flex-start",
// // //       alignItems: "center",
// // //       backgroundColor: "#1e1e2f",
// // //       padding: "15px 20px",
// // //       position: "fixed",
// // //       width: "110%",
// // //       left: 0,
// // //       top: 0,
// // //       zIndex: 1000,
// // //       borderTopLeftRadius: "10px",
// // //     },
    
// // //     logo: {
// // //       display: "flex",
// // //       alignItems: "center",
// // //       gap: "10px",
// // //       color: "white",
// // //       fontSize: "24px",
// // //       fontWeight: "bold",
// // //       marginRight: "auto",
// // //     },
    
// // //     logoImage: {
// // //       width: "40px",
// // //       height: "40px",
// // //       borderRadius: "50%",
// // //       border: "2px solid white",
// // //       objectFit: "cover",
// // //     },
    
// // //     navList: {
// // //       listStyle: "none",
// // //       display: "flex",
// // //       gap: "20px",
// // //       marginRight: "125px",
// // //     },
    
// // //     navItem: {
// // //       display: "inline",
// // //     },
    
// // //     navLink: {
// // //       textDecoration: "none",
// // //       color: "white",
// // //       fontWeight: "bold",
// // //       gap: "30px",
// // //     },
    
// // //     dashboardContainer: {
// // //       minHeight: "100vh",
// // //       backgroundColor: "#1a1a2e",
// // //       color: "white",
// // //       padding: "20px",
// // //       marginTop: "70px",
// // //     },
    
// // //     dashboardTitle: {
// // //       textAlign: "center",
// // //       fontSize: "24px",
// // //       fontWeight: "bold",
// // //       marginBottom: "20px",
// // //     },
    
// // //     timeBox: {
// // //       textAlign: "center",
// // //       backgroundColor: "#16213e",
// // //       padding: "20px",
// // //       borderRadius: "10px",
// // //       marginBottom: "20px",
// // //     },
    
// // //     timeText: {
// // //       fontSize: "32px",
// // //       fontWeight: "bold",
// // //       color: "#00a8cc",
// // //     },
    
// // //     dateText: {
// // //       fontSize: "18px",
// // //       color: "#d1d1d1",
// // //     },
    
// // //     dashboardGrid: {
// // //       display: "grid",
// // //       gridTemplateColumns: "repeat(3, 1fr)",
// // //       gap: "20px",
// // //       marginBottom: "20px",
// // //     },
    
// // //     card: {
// // //       backgroundColor: "#16213e",
// // //       padding: "20px",
// // //       borderRadius: "10px",
// // //       textAlign: "center",
// // //     },
    
// // //     cardTitle: {
// // //       fontSize: "18px",
// // //       fontWeight: "bold",
// // //       marginBottom: "10px",
// // //     },
    
// // //     uploadSection: {
// // //       display: "flex",
// // //       flexDirection: "column",
// // //       alignItems: "center",
// // //       justifyContent: "center",
// // //     },
    
// // //     uploadIcon: {
// // //       color: "#00a8cc",
// // //       marginBottom: "10px",
// // //     },
    
// // //     uploadLabel: {
// // //       backgroundColor: "#00a8cc",
// // //       padding: "10px",
// // //       borderRadius: "5px",
// // //       cursor: "pointer",
// // //       width: "fit-content",
// // //       display: "block",
// // //     },
    
// // //     fileInput: {
// // //       display: "none",
// // //     },
    
// // //     mediaPreview: {
// // //       width: "100%",
// // //       borderRadius: "10px",
// // //     },
    
// // //     placeholderText: {
// // //       color: "gray",
// // //     },
    
// // //     vehicleCount: {
// // //       fontSize: "24px",
// // //       fontWeight: "bold",
// // //       color: "#00a8cc",
// // //     },
    
// // //     fpsText: {
// // //       fontSize: "18px",
// // //       fontWeight: "bold",
// // //       color: "#ffcd56",
// // //     },
// // //   };
// // // export default Dashboard;



// // import React, { useState, useEffect, useCallback, useRef } from "react";
// // import { UploadCloud } from "lucide-react";
// // import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
// // import "chart.js/auto";
// // import GaugeChart from "react-gauge-chart";
// // import { Link } from "react-router-dom";
// // import logo from "../images/drone1.png";

// // const Dashboard = () => {
// //   const [inputFile, setInputFile] = useState(null); // For uploaded image preview
// //   const [inputVideo, setInputVideo] = useState(null); // For uploaded video preview
// //   const [outputFile, setOutputFile] = useState(null); // NOW used for output stream URL, not static file
// //   const [outputVideo, setOutputVideo] = useState(null); // For processed output video
// //   const [webcamInputUrl, setWebcamInputUrl] = useState(null); // Raw webcam input stream URL
// //   const [optimizedOutputFile, setOptimizedOutputFile] = useState(null); // Will also point to output stream for webcam
// //   const [densityFile, setDensityFile] = useState(null); // Will also point to output stream for webcam
// //   const [webcamStatus, setWebcamStatus] = useState("");
// //   const [time, setTime] = useState(new Date());
// //   const [vehicleCount, setVehicleCount] = useState(0);
// //   const [fps, setFps] = useState(0);

// //   const [showGraph, setShowGraph] = useState(false);
// //   const [lineChartData, setLineChartData] = useState({
// //     labels: [],
// //     datasets: [
// //       {
// //         label: "Traffic Flow",
// //         data: [],
// //         borderColor: "blue",
// //         backgroundColor: "rgba(0, 0, 255, 0.1)",
// //         tension: 0.4,
// //       },
// //     ],
// //   });
// //   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
// //     labels: [],
// //     datasets: [
// //       {
// //         label: "Congestion Dots",
// //         data: [],
// //         backgroundColor: "red",
// //         pointRadius: 5,
// //       },
// //     ],
// //   });
// //   const [barChartData, setBarChartData] = useState({
// //     labels: ["Low", "Medium", "High"],
// //     datasets: [
// //       {
// //         label: "Traffic Levels",
// //         data: [0, 0, 0],
// //         backgroundColor: ["green", "yellow", "red"],
// //       },
// //     ],
// //   });
// //   const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
// //     labels: [],
// //     datasets: [
// //       {
// //         label: "Congestion Dots",
// //         data: [],
// //         backgroundColor: "blue",
// //         pointRadius: 5,
// //       },
// //     ],
// //   });
// //   const [pieChartData, setPieChartData] = useState({
// //     labels: [],
// //     datasets: [{ data: [], backgroundColor: [] }],
// //   });

// //   const webcamPollingIntervalRef = useRef(null);

// //   useEffect(() => {
// //     const timer = setInterval(() => setTime(new Date()), 1000);
// //     return () => clearInterval(timer);
// //   }, []);

// //   const updateChartData = useCallback((data) => {
// //     const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

// //     setVehicleCount(vehicle_count);
// //     setFps(fps);

// //     const pieLabels = Object.keys(vehicle_types);
// //     const pieCounts = Object.values(vehicle_types);
// //     const pieColors = pieLabels.map((_, i) =>
// //       `hsl(${i * 60 + 30}, 70%, 50%)`
// //     );
// //     setPieChartData({
// //       labels: pieLabels,
// //       datasets: [
// //         {
// //           data: pieCounts,
// //           backgroundColor: pieColors,
// //           borderColor: "rgba(255, 255, 255, 0.8)",
// //           borderWidth: 1,
// //         },
// //       ],
// //     });

// //     setLineChartData(prevData => {
// //         const newLabels = [];
// //         const newData = [];
// //         const maxPoints = 15;

// //         const combinedTrafficFlowData = [...prevData.datasets[0].data.map((_, i) => ({ time: prevData.labels[i], count: prevData.datasets[0].data[i] })), ...traffic_flow_data];
        
// //         combinedTrafficFlowData.slice(-maxPoints).forEach(point => {
// //             newLabels.push(point.time);
// //             newData.push(point.count);
// //         });

// //         return {
// //             labels: newLabels,
// //             datasets: [{ ...prevData.datasets[0], data: newData }],
// //         };
// //     });

// //     setScatterFlowDotsChartData(prevData => {
// //         const newScatterData = [];
// //         const maxPoints = 20;

// //         const combinedScatterData = [...prevData.datasets[0].data, ...traffic_flow_data.map((point, index) => ({ x: prevData.datasets[0].data.length + index, y: point.count }))];
        
// //         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

// //         return {
// //             ...prevData,
// //             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
// //         };
// //     });

// //     const lowCount = congestion_data.filter(item => item.level === "Low").length;
// //     const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
// //     const highCount = congestion_data.filter(item => item.level === "High").length;
    
// //     setBarChartData(prevData => ({
// //         ...prevData,
// //         datasets: [{
// //             ...prevData.datasets[0],
// //             data: [lowCount, mediumCount, highCount]
// //         }]
// //     }));

// //     setScatterCongestionChartData(prevData => {
// //         const newScatterData = [];
// //         const maxPoints = 30;

// //         const combinedScatterData = [...prevData.datasets[0].data, ...congestion_data.map(item => {
// //             let xValue;
// //             if (item.level === "Low") xValue = 1;
// //             else if (item.level === "Medium") xValue = 2;
// //             else xValue = 3;
// //             return { x: xValue + (Math.random() - 0.5) * 0.5, y: item.count + (Math.random() - 0.5) * 5 };
// //         })];
        
// //         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

// //         return {
// //             ...prevData,
// //             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
// //         };
// //     });

// //     setShowGraph(true);
// //   }, []);

// //   const resetAllStates = useCallback(() => {
// //     setInputFile(null);
// //     setInputVideo(null);
// //     setOutputFile(null); // Clear stream URL
// //     setOutputVideo(null);
// //     setWebcamInputUrl(null);
// //     setOptimizedOutputFile(null);
// //     setDensityFile(null);
// //     setVehicleCount(0);
// //     setFps(0);
// //     setShowGraph(false);
// //     setWebcamStatus("");
// //     setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
// //     setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
// //     setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
// //     setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
// //     setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });
// //   }, []);

// //   const handleFileUpload = async (event) => {
// //     // Stop any ongoing webcam process
// //     if (webcamPollingIntervalRef.current) {
// //         clearInterval(webcamPollingIntervalRef.current);
// //         webcamPollingIntervalRef.current = null;
// //     }
// //     // Always attempt to stop the backend webcam when a new file is uploaded
// //     await fetch("http://127.0.0.1:8000/webcam/stop/");
// //     resetAllStates(); // Clear previous states

// //     const file = event.target.files[0];
// //     if (!file) return;

// //     const formData = new FormData();
// //     formData.append("file", file);

// //     const isVideo = file.type.startsWith('video/');

// //     try {
// //         // Display input file/video immediately
// //         if (isVideo) {
// //             setInputVideo(URL.createObjectURL(file));
// //         } else {
// //             setInputFile(URL.createObjectURL(file));
// //         }

// //         const response = await fetch("http://127.0.0.1:8000/predict/", {
// //             method: "POST",
// //             body: formData,
// //         });

// //         if (!response.ok) {
// //             const errorText = await response.text();
// //             throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
// //         }

// //         const data = await response.json();
        
// //         // Fetch the output media based on type
// //         const outputMediaResponse = await fetch(
// //           `http://127.0.0.1:8000/get_media/?path=${data.output_media_path}`
// //         );
// //         if (!outputMediaResponse.ok) {
// //           throw new Error(`Failed to fetch output media: ${outputMediaResponse.status}`);
// //         }
// //         const outputMediaBlob = await outputMediaResponse.blob();
// //         const outputMediaUrl = URL.createObjectURL(outputMediaBlob);

// //         if (data.media_type === "video") {
// //             setOutputVideo(outputMediaUrl);
// //             setOptimizedOutputFile(outputMediaUrl);
// //             setDensityFile(outputMediaUrl);
// //         } else { // image
// //             setOutputFile(outputMediaUrl); // This will hold the URL for static image
// //             setOptimizedOutputFile(outputMediaUrl);
// //             setDensityFile(outputMediaUrl);
// //         }

// //         updateChartData(data); // Update charts with fetched data

// //     } catch (error) {
// //         console.error("File processing error:", error);
// //         alert(`Error processing file: ${error.message}`);
// //         resetAllStates(); // Reset on error
// //     }
// //   };

// //   const handleStartWebcam = async () => {
// //     // Stop any existing webcam polling or file processing first
// //     if (webcamPollingIntervalRef.current) {
// //         clearInterval(webcamPollingIntervalRef.current);
// //         webcamPollingIntervalRef.current = null;
// //     }
// //     await fetch("http://127.0.0.1:8000/webcam/stop/"); // Ensure backend is stopped
    
// //     resetAllStates(); // Clear all previous states before starting webcam
    
// //     // Set webcam input URL to the streaming endpoint IMMEDIATELY
// //     const inputVideoStreamUrl = "http://127.0.0.1:8000/webcam/input_stream/";
// //     setWebcamInputUrl(inputVideoStreamUrl);

// //     // Set the output stream URL immediately
// //     const outputVideoStreamUrl = "http://127.0.0.1:8000/webcam/output_stream/";
// //     setOutputFile(outputVideoStreamUrl); // Repurpose outputFile for the stream
// //     setOptimizedOutputFile(outputVideoStreamUrl);
// //     setDensityFile(outputVideoStreamUrl);

// //     try {
// //       const response = await fetch("http://127.0.0.1:8000/webcam/start/");
// //       if (!response.ok) {
// //         const errorText = await response.text();
// //         throw new Error(`Failed to start webcam backend process: ${errorText}`);
// //       }

// //       const data = await response.json();
// //       setWebcamStatus(data.message || "Webcam detection started.");

// //       // Start polling for webcam detection updates (charts and stats ONLY)
// //       webcamPollingIntervalRef.current = setInterval(async () => {
// //         try {
// //           const statusResponse = await fetch("http://127.0.0.1:8000/webcam/status/");
// //           if (!statusResponse.ok) {
// //             console.error("Failed to fetch webcam status. Stopping polling.");
// //             clearInterval(webcamPollingIntervalRef.current);
// //             webcamPollingIntervalRef.current = null;
// //             setWebcamStatus("Webcam polling failed or stopped unexpectedly.");
// //             return;
// //           }
// //           const statusData = await statusResponse.json();

// //           if (statusData.running) {
// //             // Update charts and stats, images are handled by stream
// //             updateChartData(statusData);
// //           } else {
// //             setWebcamStatus("Webcam detection stopped by backend.");
// //             clearInterval(webcamPollingIntervalRef.current);
// //             webcamPollingIntervalRef.current = null;
// //             resetAllStates(); // Clear all states if backend reports stopped
// //           }

// //         } catch (pollError) {
// //           console.error("Error during webcam status polling:", pollError);
// //           clearInterval(webcamPollingIntervalRef.current);
// //           webcamPollingIntervalRef.current = null;
// //           setWebcamStatus("Webcam polling encountered an error.");
// //           resetAllStates(); // Clear all states on polling error
// //         }
// //       }, 1000); // Poll for chart data every 1 second (1000 milliseconds) <-- CHANGED FROM 10000 TO 1000

// //     } catch (error) {
// //       console.error("Webcam start error:", error);
// //       setWebcamStatus("Failed to start webcam detection: " + error.message);
// //       resetAllStates(); // Ensure all states are reset if webcam fails to start
// //     }
// //   };

// //   const handleStopWebcam = async () => {
// //     try {
// //       const response = await fetch("http://127.0.0.1:8000/webcam/stop/");
// //       if (!response.ok) {
// //         const errorText = await response.text();
// //         throw new Error(`Failed to stop webcam: ${errorText}`);
// //       }

// //       const data = await response.json();
// //       setWebcamStatus(data.message || "Webcam detection stopped.");

// //       if (webcamPollingIntervalRef.current) {
// //         clearInterval(webcamPollingIntervalRef.current);
// //         webcamPollingIntervalRef.current = null;
// //       }
// //       resetAllStates(); // Clear all states on stop
// //     } catch (error) {
// //       console.error("Webcam stop error:", error);
// //       setWebcamStatus("Failed to stop webcam detection: " + error.message);
// //     }
// //   };


// //   return (
// //     <div style={styles.dashboardContainer}>
// //       <nav style={styles.navbar}>
// //         <div style={styles.logo}>
// //           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
// //           SkyScan
// //         </div>
// //         <ul style={styles.navList}>
// //           <li><a href="/home" style={styles.navLink}>Home</a></li>
// //           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
// //           <li><a href="/home" style={styles.navLink}>Services</a></li>
// //           <li><a href="/home" style={styles.navLink}>Contact</a></li>
// //           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
// //         </ul>
// //       </nav>

// //       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

// //       <div style={styles.timeBox}>
// //         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
// //         <p style={styles.dateText}>{time.toDateString()}</p>
// //       </div>

// //       <div style={styles.dashboardGrid}>
// //         <div style={{ ...styles.card, ...styles.uploadSection }}>
// //           <UploadCloud size={48} style={styles.uploadIcon} />
// //           <input
// //             type="file"
// //             accept="image/*,video/*"
// //             onChange={handleFileUpload}
// //             style={styles.fileInput}
// //             id="fileInput"
// //           />

// //           <label htmlFor="fileInput" style={styles.uploadLabel}>
// //             Upload Image/Video
// //           </label>

// //           <button
// //             onClick={handleStartWebcam}
// //             style={{
// //               ...styles.uploadLabel,
// //               border: "none",
// //               backgroundColor: "#00a8cc",
// //               color: "white",
// //               marginTop: "10px",
// //               textAlign: "center",
// //             }}
// //           >
// //             Start Webcam Detection
// //           </button>
// //           <button
// //             onClick={handleStopWebcam}
// //             style={{
// //               ...styles.uploadLabel,
// //               border: "none",
// //               backgroundColor: "#cc0000",
// //               color: "white",
// //               marginTop: "10px",
// //               textAlign: "center",
// //             }}
// //           >
// //             Stop Webcam Detection
// //           </button>

// //           {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
// //         </div>

// //         <div style={styles.card}>
// //           <h2 style={styles.cardTitle}>Input</h2>
// //           {webcamInputUrl ? (
// //             <img src={webcamInputUrl} alt="Webcam Input Stream" style={styles.mediaPreview} key={webcamInputUrl} />
// //           ) : inputVideo ? (
// //             <video src={inputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// //           ) : inputFile ? (
// //             <img src={inputFile} alt="Uploaded Input" style={styles.mediaPreview} />
// //           ) : (
// //             <p style={styles.placeholderText}>No input selected</p>
// //           )}
// //         </div>

// //         <div style={styles.card}>
// //           <h2 style={styles.cardTitle}>Output</h2>
// //           {outputVideo ? ( // This is for uploaded video processing output
// //             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// //           ) : outputFile ? ( // This now handles the webcam output stream
// //             <img src={outputFile} alt="Webcam Output Stream" style={styles.mediaPreview} key={outputFile} />
// //           ) : (
// //             <p style={styles.placeholderText}>No output generated</p>
// //           )}
// //         </div>
// //       </div>

// //       <div style={styles.dashboardGrid}>
// //         <div style={styles.card}>
// //           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
// //           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
// //           <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p>

// //           <GaugeChart
// //             id="fps-gauge"
// //             nrOfLevels={30}
// //             percent={Math.min(fps / 60, 1)}
// //             colors={["#ff0000", "#ffa500", "#00ff00"]}
// //             arcWidth={0.3}
// //             textColor="white"
// //             animate={false}
// //             needleColor="#ffffff"
// //             needleBaseColor="#ffffff"
// //           />
// //         </div>
// //         <div style={styles.card}>
// //           <h2 style={styles.cardTitle}>Density Map</h2>
// //           {outputVideo ? (
// //             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// //           ) : densityFile ? (
// //             <img src={densityFile} alt="Density Map" style={styles.mediaPreview} key={densityFile} />
// //           ) : (
// //             <p style={styles.placeholderText}>No data</p>
// //           )}
// //         </div>
// //         <div style={styles.card}>
// //           <h2 style={styles.cardTitle}>Optimized Output</h2>
// //           {outputVideo ? (
// //             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
// //           ) : optimizedOutputFile ? (
// //             <img src={optimizedOutputFile} alt="Optimized Output" style={styles.mediaPreview} key={optimizedOutputFile} />
// //           ) : (
// //             <p style={styles.placeholderText}>No output generated</p>
// //           )}
// //         </div>
// //       </div>

// //       <div style={styles.dashboardGrid}>
// //         <div style={styles.card}>
// //           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
// //           {showGraph && lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// //           {showGraph && scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// //         </div>
// //         <div style={styles.card}>
// //           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
// //           <div style={{ width: "340px", height: "340px" }}>
// //             {showGraph && pieChartData.labels.length > 0 ? (
// //               <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
// //             ) : (
// //               <p style={{ color: "gray" }}>No data available</p>
// //             )}
// //           </div>
// //         </div>
// //         <div style={styles.card}>
// //           <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
// //           {showGraph && barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// //           {showGraph && scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // const styles = {
// //     navbar: {
// //       display: "flex",
// //       justifyContent: "flex-start",
// //       alignItems: "center",
// //       backgroundColor: "#1e1e2f",
// //       padding: "15px 20px",
// //       position: "fixed",
// //       width: "110%",
// //       left: 0,
// //       top: 0,
// //       zIndex: 1000,
// //       borderTopLeftRadius: "10px",
// //     },
    
// //     logo: {
// //       display: "flex",
// //       alignItems: "center",
// //       gap: "10px",
// //       color: "white",
// //       fontSize: "24px",
// //       fontWeight: "bold",
// //       marginRight: "auto",
// //     },
    
// //     logoImage: {
// //       width: "40px",
// //       height: "40px",
// //       borderRadius: "50%",
// //       border: "2px solid white",
// //       objectFit: "cover",
// //     },
    
// //     navList: {
// //       listStyle: "none",
// //       display: "flex",
// //       gap: "20px",
// //       marginRight: "125px",
// //     },
    
// //     navItem: {
// //       display: "inline",
// //     },
    
// //     navLink: {
// //       textDecoration: "none",
// //       color: "white",
// //       fontWeight: "bold",
// //       gap: "30px",
// //     },
    
// //     dashboardContainer: {
// //       minHeight: "100vh",
// //       backgroundColor: "#1a1a2e",
// //       color: "white",
// //       padding: "20px",
// //       marginTop: "70px",
// //     },
    
// //     dashboardTitle: {
// //       textAlign: "center",
// //       fontSize: "24px",
// //       fontWeight: "bold",
// //       marginBottom: "20px",
// //     },
    
// //     timeBox: {
// //       textAlign: "center",
// //       backgroundColor: "#16213e",
// //       padding: "20px",
// //       borderRadius: "10px",
// //       marginBottom: "20px",
// //     },
    
// //     timeText: {
// //       fontSize: "32px",
// //       fontWeight: "bold",
// //       color: "#00a8cc",
// //     },
    
// //     dateText: {
// //       fontSize: "18px",
// //       color: "#d1d1d1",
// //     },
    
// //     dashboardGrid: {
// //       display: "grid",
// //       gridTemplateColumns: "repeat(3, 1fr)",
// //       gap: "20px",
// //       marginBottom: "20px",
// //     },
    
// //     card: {
// //       backgroundColor: "#16213e",
// //       padding: "20px",
// //       borderRadius: "10px",
// //       textAlign: "center",
// //     },
    
// //     cardTitle: {
// //       fontSize: "18px",
// //       fontWeight: "bold",
// //       marginBottom: "10px",
// //     },
    
// //     uploadSection: {
// //       display: "flex",
// //       flexDirection: "column",
// //       alignItems: "center",
// //       justifyContent: "center",
// //     },
    
// //     uploadIcon: {
// //       color: "#00a8cc",
// //       marginBottom: "10px",
// //     },
    
// //     uploadLabel: {
// //       backgroundColor: "#00a8cc",
// //       padding: "10px",
// //       borderRadius: "5px",
// //       cursor: "pointer",
// //       width: "fit-content",
// //       display: "block",
// //     },
    
// //     fileInput: {
// //       display: "none",
// //     },
    
// //     mediaPreview: {
// //       width: "100%",
// //       borderRadius: "10px",
// //     },
    
// //     placeholderText: {
// //       color: "gray",
// //     },
    
// //     vehicleCount: {
// //       fontSize: "24px",
// //       fontWeight: "bold",
// //       color: "#00a8cc",
// //     },
    
// //     fpsText: {
// //       fontSize: "18px",
// //       fontWeight: "bold",
// //       color: "#ffcd56",
// //     },
// //   };
// // export default Dashboard;




// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { UploadCloud } from "lucide-react";
// import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
// import "chart.js/auto";
// import GaugeChart from "react-gauge-chart";
// import { Link } from "react-router-dom";
// import logo from "../images/drone1.png";

// const Dashboard = () => {
//   const [inputFile, setInputFile] = useState(null); // For uploaded image preview
//   const [inputVideo, setInputVideo] = useState(null); // For uploaded video preview
//   const [outputFile, setOutputFile] = useState(null); // NOW used for output stream URL, not static file
//   const [outputVideo, setOutputVideo] = useState(null); // For processed output video
//   const [webcamInputUrl, setWebcamInputUrl] = useState(null); // Raw webcam input stream URL
//   const [optimizedOutputFile, setOptimizedOutputFile] = useState(null); // Will point to optimized output stream
//   const [densityFile, setDensityFile] = useState(null); // Will point to density map stream
//   const [webcamStatus, setWebcamStatus] = useState("");
//   const [time, setTime] = useState(new Date());
//   const [vehicleCount, setVehicleCount] = useState(0);
//   const [fps, setFps] = useState(0);

//   const [showGraph, setShowGraph] = useState(false);
//   const [lineChartData, setLineChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: "Traffic Flow",
//         data: [],
//         borderColor: "blue",
//         backgroundColor: "rgba(0, 0, 255, 0.1)",
//         tension: 0.4,
//       },
//     ],
//   });
//   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: "Congestion Dots",
//         data: [],
//         backgroundColor: "red",
//         pointRadius: 5,
//       },
//     ],
//   });
//   const [barChartData, setBarChartData] = useState({
//     labels: ["Low", "Medium", "High"],
//     datasets: [
//       {
//         label: "Traffic Levels",
//         data: [0, 0, 0],
//         backgroundColor: ["green", "yellow", "red"],
//       },
//     ],
//   });
//   const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: "Congestion Dots",
//         data: [],
//         backgroundColor: "blue",
//         pointRadius: 5,
//       },
//     ],
//   });
//   const [pieChartData, setPieChartData] = useState({
//     labels: [],
//     datasets: [{ data: [], backgroundColor: [] }],
//   });

//   const webcamPollingIntervalRef = useRef(null);

//   useEffect(() => {
//     const timer = setInterval(() => setTime(new Date()), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const updateChartData = useCallback((data) => {
//     const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

//     setVehicleCount(vehicle_count);
//     setFps(fps);

//     const pieLabels = Object.keys(vehicle_types);
//     const pieCounts = Object.values(vehicle_types);
//     const pieColors = pieLabels.map((_, i) =>
//       `hsl(${i * 60 + 30}, 70%, 50%)`
//     );
//     setPieChartData({
//       labels: pieLabels,
//       datasets: [
//         {
//           data: pieCounts,
//           backgroundColor: pieColors,
//           borderColor: "rgba(255, 255, 255, 0.8)",
//           borderWidth: 1,
//         },
//       ],
//     });

//     setLineChartData(prevData => {
//         const newLabels = [];
//         const newData = [];
//         const maxPoints = 15;

//         const combinedTrafficFlowData = [...prevData.datasets[0].data.map((_, i) => ({ time: prevData.labels[i], count: prevData.datasets[0].data[i] })), ...traffic_flow_data];
        
//         combinedTrafficFlowData.slice(-maxPoints).forEach(point => {
//             newLabels.push(point.time);
//             newData.push(point.count);
//         });

//         return {
//             labels: newLabels,
//             datasets: [{ ...prevData.datasets[0], data: newData }],
//         };
//     });

//     setScatterFlowDotsChartData(prevData => {
//         const newScatterData = [];
//         const maxPoints = 20;

//         const combinedScatterData = [...prevData.datasets[0].data, ...traffic_flow_data.map((point, index) => ({ x: prevData.datasets[0].data.length + index, y: point.count }))];
        
//         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

//         return {
//             ...prevData,
//             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
//         };
//     });

//     const lowCount = congestion_data.filter(item => item.level === "Low").length;
//     const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
//     const highCount = congestion_data.filter(item => item.level === "High").length;
    
//     setBarChartData(prevData => ({
//         ...prevData,
//         datasets: [{
//             ...prevData.datasets[0],
//             data: [lowCount, mediumCount, highCount]
//         }]
//     }));

//     setScatterCongestionChartData(prevData => {
//         const newScatterData = [];
//         const maxPoints = 30;

//         const combinedScatterData = [...prevData.datasets[0].data, ...congestion_data.map(item => {
//             let xValue;
//             if (item.level === "Low") xValue = 1;
//             else if (item.level === "Medium") xValue = 2;
//             else xValue = 3;
//             return { x: xValue + (Math.random() - 0.5) * 0.5, y: item.count + (Math.random() - 0.5) * 5 };
//         })];
        
//         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

//         return {
//             ...prevData,
//             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
//         };
//     });

//     setShowGraph(true);
//   }, []);

//   const resetAllStates = useCallback(() => {
//     setInputFile(null);
//     setInputVideo(null);
//     setOutputFile(null); 
//     setOutputVideo(null);
//     setWebcamInputUrl(null);
//     setOptimizedOutputFile(null); 
//     setDensityFile(null); 
//     setVehicleCount(0);
//     setFps(0);
//     setShowGraph(false);
//     setWebcamStatus("");
//     setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
//     setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
//     setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
//     setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
//     setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });
//   }, []);

//   const handleFileUpload = async (event) => {
//     if (webcamPollingIntervalRef.current) {
//         clearInterval(webcamPollingIntervalRef.current);
//         webcamPollingIntervalRef.current = null;
//     }
//     await fetch("http://127.0.0.1:8000/webcam/stop/");
    
//     resetAllStates(); 

//     const file = event.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);

//     const isVideo = file.type.startsWith('video/');

//     try {
//         if (isVideo) {
//             setInputVideo(URL.createObjectURL(file));
//         } else {
//             setInputFile(URL.createObjectURL(file));
//         }

//         const response = await fetch("http://127.0.0.1:8000/predict/", {
//             method: "POST",
//             body: formData,
//         });

//         if (!response.ok) {
//             const errorText = await response.text();
//             throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
//         }

//         const data = await response.json();
        
//         // Fetch and set the main output media (processed image or video)
//         const outputMediaResponse = await fetch(
//           `http://127.0.0.1:8000/get_media/?path=${data.output_media_path}`
//         );
//         if (!outputMediaResponse.ok) {
//           throw new Error(`Failed to fetch output media: ${outputMediaResponse.status}`);
//         }
//         const outputMediaBlob = await outputMediaResponse.blob();
//         const outputMediaUrl = URL.createObjectURL(outputMediaBlob);

//         if (data.media_type === "video") {
//             setOutputVideo(outputMediaUrl);
//             // For uploaded videos, a density map is not generated per frame in the predict endpoint.
//             // So, clear these states to avoid showing old data or broken images.
//             setDensityFile(null); 
//             setOptimizedOutputFile(null); 
//         } else { // For image uploads
//             setOutputFile(outputMediaUrl); // Set the processed image with bounding boxes
            
//             // Fetch and set the density map specifically for the uploaded image
//             if (data.density_map_path) {
//                 const densityMapResponse = await fetch(
//                     `http://127.0.0.1:8000/get_media/?path=${data.density_map_path}`
//                 );
//                 if (!densityMapResponse.ok) {
//                     console.warn(`Failed to fetch density map: ${densityMapResponse.status}`);
//                     setDensityFile(null); // Set to null if fetching failed
//                 } else {
//                     const densityMapBlob = await densityMapResponse.blob();
//                     setDensityFile(URL.createObjectURL(densityMapBlob));
//                 }
//             } else {
//                 setDensityFile(null); // No density map path provided for this image
//             }
            
//             // For optimized output of images, we're currently just showing the main processed output.
//             // If you implement a separate optimized output generation for images in backend,
//             // you'd add a similar fetch logic for it here.
//             setOptimizedOutputFile(outputMediaUrl); 
//         }

//         updateChartData(data); 

//     } catch (error) {
//         console.error("File processing error:", error);
//         alert(`Error processing file: ${error.message}`);
//         resetAllStates(); 
//     }
//   };

//   const handleStartWebcam = async () => {
//     if (webcamPollingIntervalRef.current) {
//         clearInterval(webcamPollingIntervalRef.current);
//         webcamPollingIntervalRef.current = null;
//     }
//     await fetch("http://127.0.0.1:8000/webcam/stop/");
    
//     resetAllStates(); 
    
//     // Set webcam input URL to the streaming endpoint IMMEDIATELY
//     const inputVideoStreamUrl = "http://127.0.0.1:8000/webcam/input_stream/";
//     setWebcamInputUrl(inputVideoStreamUrl);

//     // Set the main output stream URL
//     const outputVideoStreamUrl = "http://127.0.0.1:8000/webcam/output_stream/";
//     setOutputFile(outputVideoStreamUrl); 

//     // Set the DENSITY MAP stream URL
//     const densityMapStreamUrl = "http://127.0.0.1:8000/webcam/density_map_stream/";
//     setDensityFile(densityMapStreamUrl); // Point densityFile to the new stream

//     // Set the OPTIMIZED OUTPUT stream URL
//     const optimizedOutputSteamUrl = "http://127.0.0.1:8000/webcam/optimized_output_stream/";
//     setOptimizedOutputFile(optimizedOutputSteamUrl); // Point optimizedOutputFile to the new stream

//     try {
//       const response = await fetch("http://127.0.0.1:8000/webcam/start/");
//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(`Failed to start webcam backend process: ${errorText}`);
//       }

//       const data = await response.json();
//       setWebcamStatus(data.message || "Webcam detection started.");

//       webcamPollingIntervalRef.current = setInterval(async () => {
//         try {
//           const statusResponse = await fetch("http://127.0.0.1:8000/webcam/status/");
//           if (!statusResponse.ok) {
//             console.error("Failed to fetch webcam status. Stopping polling.");
//             clearInterval(webcamPollingIntervalRef.current);
//             webcamPollingIntervalRef.current = null;
//             setWebcamStatus("Webcam polling failed or stopped unexpectedly.");
//             return;
//           }
//           const statusData = await statusResponse.json();

//           if (statusData.running) {
//             updateChartData(statusData);
//           } else {
//             setWebcamStatus("Webcam detection stopped by backend.");
//             clearInterval(webcamPollingIntervalRef.current);
//             webcamPollingIntervalRef.current = null;
//             resetAllStates(); 
//           }

//         } catch (pollError) {
//           console.error("Error during webcam status polling:", pollError);
//           clearInterval(webcamPollingIntervalRef.current);
//           webcamPollingIntervalRef.current = null;
//           setWebcamStatus("Webcam polling encountered an error.");
//           resetAllStates(); 
//         }
//       }, 1000); 

//     } catch (error) {
//       console.error("Webcam start error:", error);
//       setWebcamStatus("Failed to start webcam detection: " + error.message);
//       resetAllStates(); 
//     }
//   };

//   const handleStopWebcam = async () => {
//     try {
//       const response = await fetch("http://127.0.0.1:8000/webcam/stop/");
//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(`Failed to stop webcam: ${errorText}`);
//       }

//       const data = await response.json();
//       setWebcamStatus(data.message || "Webcam detection stopped.");

//       if (webcamPollingIntervalRef.current) {
//         clearInterval(webcamPollingIntervalRef.current);
//         webcamPollingIntervalRef.current = null;
//       }
//       resetAllStates(); 
//     } catch (error) {
//       console.error("Webcam stop error:", error);
//       setWebcamStatus("Failed to stop webcam detection: " + error.message);
//     }
//   };


//   return (
//     <div style={styles.dashboardContainer}>
//       <nav style={styles.navbar}>
//         <div style={styles.logo}>
//           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
//           SkyScan
//         </div>
//         <ul style={styles.navList}>
//           <li><a href="/home" style={styles.navLink}>Home</a></li>
//           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
//           <li><a href="/home" style={styles.navLink}>Services</a></li>
//           <li><a href="/home" style={styles.navLink}>Contact</a></li>
//           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
//         </ul>
//       </nav>

//       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

//       <div style={styles.timeBox}>
//         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
//         <p style={styles.dateText}>{time.toDateString()}</p>
//       </div>

//       <div style={styles.dashboardGrid}>
//         <div style={{ ...styles.card, ...styles.uploadSection }}>
//           <UploadCloud size={48} style={styles.uploadIcon} />
//           <input
//             type="file"
//             accept="image/*,video/*"
//             onChange={handleFileUpload}
//             style={styles.fileInput}
//             id="fileInput"
//           />

//           <label htmlFor="fileInput" style={styles.uploadLabel}>
//             Upload Image/Video
//           </label>

//           <button
//             onClick={handleStartWebcam}
//             style={{
//               ...styles.uploadLabel,
//               border: "none",
//               backgroundColor: "#00a8cc",
//               color: "white",
//               marginTop: "10px",
//               textAlign: "center",
//             }}
//           >
//             Start Webcam Detection
//           </button>
//           <button
//             onClick={handleStopWebcam}
//             style={{
//               ...styles.uploadLabel,
//               border: "none",
//               backgroundColor: "#cc0000",
//               color: "white",
//               marginTop: "10px",
//               textAlign: "center",
//             }}
//           >
//             Stop Webcam Detection
//           </button>

//           {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
//         </div>

//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Input</h2>
//           {webcamInputUrl ? (
//             <img src={webcamInputUrl} alt="Webcam Input Stream" style={styles.mediaPreview} key={webcamInputUrl} />
//           ) : inputVideo ? (
//             <video src={inputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
//           ) : inputFile ? (
//             <img src={inputFile} alt="Uploaded Input" style={styles.mediaPreview} />
//           ) : (
//             <p style={styles.placeholderText}>No input selected</p>
//           )}
//         </div>

//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Output</h2>
//           {outputVideo ? ( 
//             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
//           ) : outputFile ? ( 
//             <img src={outputFile} alt="Webcam Output Stream" style={styles.mediaPreview} key={outputFile} />
//           ) : (
//             <p style={styles.placeholderText}>No output generated</p>
//           )}
//         </div>
//       </div>

//       <div style={styles.dashboardGrid}>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
//           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
//           <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p>

//           <GaugeChart
//             id="fps-gauge"
//             nrOfLevels={30}
//             percent={Math.min(fps / 60, 1)}
//             colors={["#ff0000", "#ffa500", "#00ff00"]}
//             arcWidth={0.3}
//             textColor="white"
//             animate={false}
//             needleColor="#ffffff"
//             needleBaseColor="#ffffff"
//           />
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Density Map</h2>
//           {/* Displays density map stream for webcam, or static density map for uploaded image */}
//           {outputVideo ? ( // If video uploaded, clear density map (as backend doesn't make one for uploaded videos)
//             <p style={styles.placeholderText}>Density map not available for uploaded video</p>
//           ) : densityFile ? (
//             <img src={densityFile} alt="Density Map" style={styles.mediaPreview} key={densityFile} />
//           ) : (
//             <p style={styles.placeholderText}>No data</p>
//           )}
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Optimized Output</h2>
//           {/* For uploaded videos, clear optimized output as backend doesn't make one */}
//           {outputVideo ? (
//             <p style={styles.placeholderText}>Optimized output not available for uploaded video</p>
//           ) : optimizedOutputFile ? (
//             <img src={optimizedOutputFile} alt="Optimized Output" style={styles.mediaPreview} key={optimizedOutputFile} />
//           ) : (
//             <p style={styles.placeholderText}>No output generated</p>
//           )}
//         </div>
//       </div>

//       <div style={styles.dashboardGrid}>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
//           {showGraph && lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//           {showGraph && scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
//           <div style={{ width: "340px", height: "340px" }}>
//             {showGraph && pieChartData.labels.length > 0 ? (
//               <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
//             ) : (
//               <p style={{ color: "gray" }}>No data available</p>
//             )}
//           </div>
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
//           {showGraph && barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//           {showGraph && scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//         </div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//     navbar: {
//       display: "flex",
//       justifyContent: "flex-start",
//       alignItems: "center",
//       backgroundColor: "#1e1e2f",
//       padding: "15px 20px",
//       position: "fixed",
//       width: "110%",
//       left: 0,
//       top: 0,
//       zIndex: 1000,
//       borderTopLeftRadius: "10px",
//     },
    
//     logo: {
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       color: "white",
//       fontSize: "24px",
//       fontWeight: "bold",
//       marginRight: "auto",
//     },
    
//     logoImage: {
//       width: "40px",
//       height: "40px",
//       borderRadius: "50%",
//       border: "2px solid white",
//       objectFit: "cover",
//     },
    
//     navList: {
//       listStyle: "none",
//       display: "flex",
//       gap: "20px",
//       marginRight: "125px",
//     },
    
//     navItem: {
//       display: "inline",
//     },
    
//     navLink: {
//       textDecoration: "none",
//       color: "white",
//       fontWeight: "bold",
//       gap: "30px",
//     },
    
//     dashboardContainer: {
//       minHeight: "100vh",
//       backgroundColor: "#1a1a2e",
//       color: "white",
//       padding: "20px",
//       marginTop: "70px",
//     },
    
//     dashboardTitle: {
//       textAlign: "center",
//       fontSize: "24px",
//       fontWeight: "bold",
//       marginBottom: "20px",
//     },
    
//     timeBox: {
//       textAlign: "center",
//       backgroundColor: "#16213e",
//       padding: "20px",
//       borderRadius: "10px",
//       marginBottom: "20px",
//     },
    
//     timeText: {
//       fontSize: "32px",
//       fontWeight: "bold",
//       color: "#00a8cc",
//     },
    
//     dateText: {
//       fontSize: "18px",
//       color: "#d1d1d1",
//     },
    
//     dashboardGrid: {
//       display: "grid",
//       gridTemplateColumns: "repeat(3, 1fr)",
//       gap: "20px",
//       marginBottom: "20px",
//     },
    
//     card: {
//       backgroundColor: "#16213e",
//       padding: "20px",
//       borderRadius: "10px",
//       textAlign: "center",
//     },
    
//     uploadSection: {
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//     },
    
//     uploadIcon: {
//       color: "#00a8cc",
//       marginBottom: "10px",
//     },
    
//     uploadLabel: {
//       backgroundColor: "#00a8cc",
//       padding: "10px",
//       borderRadius: "5px",
//       cursor: "pointer",
//       width: "fit-content",
//       display: "block",
//     },
    
//     fileInput: {
//       display: "none",
//     },
    
//     mediaPreview: {
//       width: "100%",
//       borderRadius: "10px",
//     },
    
//     placeholderText: {
//       color: "gray",
//     },
    
//     vehicleCount: {
//       fontSize: "24px",
//       fontWeight: "bold",
//       color: "#00a8cc",
//     },
    
//     fpsText: {
//       fontSize: "18px",
//       fontWeight: "bold",
//       color: "#ffcd56",
//     },
//   };
// export default Dashboard;



// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { UploadCloud } from "lucide-react";
// import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
// import "chart.js/auto";
// import GaugeChart from "react-gauge-chart";
// import { Link } from "react-router-dom";
// import logo from "../images/drone1.png";

// const Dashboard = () => {
//   const [inputFile, setInputFile] = useState(null); // For uploaded image preview
//   const [inputVideo, setInputVideo] = useState(null); // For uploaded video preview
//   const [outputFile, setOutputFile] = useState(null); // Used for processed image or processed webcam stream URL
//   const [outputVideo, setOutputVideo] = useState(null); // For processed output video
//   const [webcamInputUrl, setWebcamInputUrl] = useState(null); // Raw webcam input stream URL
//   const [optimizedOutputFile, setOptimizedOutputFile] = useState(null); // Will point to SAHI-processed output stream/image
//   const [densityFile, setDensityFile] = useState(null); // Will point to density map stream/image
//   const [webcamStatus, setWebcamStatus] = useState("");
//   const [time, setTime] = useState(new Date());
//   const [vehicleCount, setVehicleCount] = useState(0);
//   const [fps, setFps] = useState(0);

//   const [showGraph, setShowGraph] = useState(false);
//   const [lineChartData, setLineChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: "Traffic Flow",
//         data: [],
//         borderColor: "blue",
//         backgroundColor: "rgba(0, 0, 255, 0.1)",
//         tension: 0.4,
//       },
//     ],
//   });
//   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: "Congestion Dots",
//         data: [],
//         backgroundColor: "red",
//         pointRadius: 5,
//       },
//     ],
//   });
//   const [barChartData, setBarChartData] = useState({
//     labels: ["Low", "Medium", "High"],
//     datasets: [
//       {
//         label: "Traffic Levels",
//         data: [0, 0, 0],
//         backgroundColor: ["green", "yellow", "red"],
//       },
//     ],
//   });
//   const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: "Congestion Dots",
//         data: [],
//         backgroundColor: "blue",
//         pointRadius: 5,
//       },
//     ],
//   });
//   const [pieChartData, setPieChartData] = useState({
//     labels: [],
//     datasets: [{ data: [], backgroundColor: [] }],
//   });

//   const webcamPollingIntervalRef = useRef(null);

//   useEffect(() => {
//     const timer = setInterval(() => setTime(new Date()), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const updateChartData = useCallback((data) => {
//     const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

//     setVehicleCount(vehicle_count);
//     setFps(fps);

//     const pieLabels = Object.keys(vehicle_types);
//     const pieCounts = Object.values(vehicle_types);
//     const pieColors = pieLabels.map((_, i) =>
//       `hsl(${i * 60 + 30}, 70%, 50%)`
//     );
//     setPieChartData({
//       labels: pieLabels,
//       datasets: [
//         {
//           data: pieCounts,
//           backgroundColor: pieColors,
//           borderColor: "rgba(255, 255, 255, 0.8)",
//           borderWidth: 1,
//         },
//       ],
//     });

//     setLineChartData(prevData => {
//         const newLabels = [];
//         const newData = [];
//         const maxPoints = 15;

//         const combinedTrafficFlowData = [...prevData.datasets[0].data.map((_, i) => ({ time: prevData.labels[i], count: prevData.datasets[0].data[i] })), ...traffic_flow_data];
        
//         combinedTrafficFlowData.slice(-maxPoints).forEach(point => {
//             newLabels.push(point.time);
//             newData.push(point.count);
//         });

//         return {
//             labels: newLabels,
//             datasets: [{ ...prevData.datasets[0], data: newData }],
//         };
//     });

//     setScatterFlowDotsChartData(prevData => {
//         const newScatterData = [];
//         const maxPoints = 20;

//         const combinedScatterData = [...prevData.datasets[0].data, ...traffic_flow_data.map((point, index) => ({ x: prevData.datasets[0].data.length + index, y: point.count }))];
        
//         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

//         return {
//             ...prevData,
//             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
//         };
//     });

//     const lowCount = congestion_data.filter(item => item.level === "Low").length;
//     const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
//     const highCount = congestion_data.filter(item => item.level === "High").length;
    
//     setBarChartData(prevData => ({
//         ...prevData,
//         datasets: [{
//             ...prevData.datasets[0],
//             data: [lowCount, mediumCount, highCount]
//         }]
//     }));

//     setScatterCongestionChartData(prevData => {
//         const newScatterData = [];
//         const maxPoints = 30;

//         const combinedScatterData = [...prevData.datasets[0].data, ...congestion_data.map(item => {
//             let xValue;
//             if (item.level === "Low") xValue = 1;
//             else if (item.level === "Medium") xValue = 2;
//             else xValue = 3;
//             return { x: xValue + (Math.random() - 0.5) * 0.5, y: item.count + (Math.random() - 0.5) * 5 };
//         })];
        
//         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

//         return {
//             ...prevData,
//             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
//         };
//     });

//     setShowGraph(true);
//   }, []);

//   const resetAllStates = useCallback(() => {
//     setInputFile(null);
//     setInputVideo(null);
//     setOutputFile(null); 
//     setOutputVideo(null);
//     setWebcamInputUrl(null);
//     setOptimizedOutputFile(null); 
//     setDensityFile(null); 
//     setVehicleCount(0);
//     setFps(0);
//     setShowGraph(false);
//     setWebcamStatus("");
//     setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
//     setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
//     setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
//     setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
//     setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });
//   }, []);

//   const handleFileUpload = async (event) => {
//     if (webcamPollingIntervalRef.current) {
//         clearInterval(webcamPollingIntervalRef.current);
//         webcamPollingIntervalRef.current = null;
//     }
//     await fetch("http://127.0.0.1:8000/webcam/stop/");
    
//     resetAllStates(); 

//     const file = event.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);

//     const isVideo = file.type.startsWith('video/');

//     try {
//         if (isVideo) {
//             setInputVideo(URL.createObjectURL(file));
//         } else {
//             setInputFile(URL.createObjectURL(file));
//         }

//         const response = await fetch("http://127.0.0.1:8000/predict/", {
//             method: "POST",
//             body: formData,
//         });

//         if (!response.ok) {
//             const errorText = await response.text();
//             throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
//         }

//         const data = await response.json();
        
//         // Fetch and set the main output media (processed image or video)
//         const outputMediaResponse = await fetch(
//           `http://127.0.0.1:8000/get_media/?path=${data.output_media_path}`
//         );
//         if (!outputMediaResponse.ok) {
//           throw new Error(`Failed to fetch output media: ${outputMediaResponse.status}`);
//         }
//         const outputMediaBlob = await outputMediaResponse.blob();
//         const outputMediaUrl = URL.createObjectURL(outputMediaBlob);

//         if (data.media_type === "video") {
//             setOutputVideo(outputMediaUrl);
//             // For uploaded videos, SAHI and density map are not generated per frame in the predict endpoint.
//             // So, clear these states to avoid showing old data or broken images.
//             setDensityFile(null); 
//             setOptimizedOutputFile(null); 
//         } else { // For image uploads
//             setOutputFile(outputMediaUrl); // Set the processed image with standard YOLO bounding boxes
            
//             // Fetch and set the density map specifically for the uploaded image
//             if (data.density_map_path) {
//                 const densityMapResponse = await fetch(
//                     `http://127.0.0.1:8000/get_media/?path=${data.density_map_path}`
//                 );
//                 if (!densityMapResponse.ok) {
//                     console.warn(`Failed to fetch density map: ${densityMapResponse.status}`);
//                     setDensityFile(null); // Set to null if fetching failed
//                 } else {
//                     const densityMapBlob = await densityMapResponse.blob();
//                     setDensityFile(URL.createObjectURL(densityMapBlob));
//                 }
//             } else {
//                 setDensityFile(null); // No density map path provided for this image
//             }
            
//             // Fetch and set the SAHI-optimized output for the uploaded image
//             if (data.optimized_output_path) {
//                 const optimizedOutputResponse = await fetch(
//                     `http://127.0.0.1:8000/get_media/?path=${data.optimized_output_path}`
//                 );
//                 if (!optimizedOutputResponse.ok) {
//                     console.warn(`Failed to fetch optimized output: ${optimizedOutputResponse.status}`);
//                     setOptimizedOutputFile(null); // Set to null if fetching failed
//                 } else {
//                     const optimizedOutputBlob = await optimizedOutputResponse.blob();
//                     setOptimizedOutputFile(URL.createObjectURL(optimizedOutputBlob));
//                 }
//             } else {
//                 setOptimizedOutputFile(null); // No optimized output path provided for this image
//             }
//         }

//         updateChartData(data); 

//     } catch (error) {
//         console.error("File processing error:", error);
//         alert(`Error processing file: ${error.message}`);
//         resetAllStates(); 
//     }
//   };

//   const handleStartWebcam = async () => {
//     if (webcamPollingIntervalRef.current) {
//         clearInterval(webcamPollingIntervalRef.current);
//         webcamPollingIntervalRef.current = null;
//     }
//     await fetch("http://127.0.0.1:8000/webcam/stop/");
    
//     resetAllStates(); 
    
//     // Set webcam input URL to the streaming endpoint IMMEDIATELY
//     const inputVideoStreamUrl = "http://127.0.0.1:8000/webcam/input_stream/";
//     setWebcamInputUrl(inputVideoStreamUrl);

//     // Set the main output stream URL
//     const outputVideoStreamUrl = "http://127.0.0.1:8000/webcam/output_stream/";
//     setOutputFile(outputVideoStreamUrl); 

//     // Set the DENSITY MAP stream URL
//     const densityMapStreamUrl = "http://127.0.0.1:8000/webcam/density_map_stream/";
//     setDensityFile(densityMapStreamUrl); 

//     // Set the OPTIMIZED OUTPUT stream URL (this will now be the SAHI stream)
//     const optimizedOutputSteamUrl = "http://127.0.0.1:8000/webcam/optimized_output_stream/";
//     setOptimizedOutputFile(optimizedOutputSteamUrl); 

//     try {
//       const response = await fetch("http://127.0.0.1:8000/webcam/start/");
//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(`Failed to start webcam backend process: ${errorText}`);
//       }

//       const data = await response.json();
//       setWebcamStatus(data.message || "Webcam detection started.");

//       webcamPollingIntervalRef.current = setInterval(async () => {
//         try {
//           const statusResponse = await fetch("http://127.0.0.1:8000/webcam/status/");
//           if (!statusResponse.ok) {
//             console.error("Failed to fetch webcam status. Stopping polling.");
//             clearInterval(webcamPollingIntervalRef.current);
//             webcamPollingIntervalRef.current = null;
//             setWebcamStatus("Webcam polling failed or stopped unexpectedly.");
//             return;
//           }
//           const statusData = await statusResponse.json();

//           if (statusData.running) {
//             updateChartData(statusData);
//           } else {
//             setWebcamStatus("Webcam detection stopped by backend.");
//             clearInterval(webcamPollingIntervalRef.current);
//             webcamPollingIntervalRef.current = null;
//             resetAllStates(); 
//           }

//         } catch (pollError) {
//           console.error("Error during webcam status polling:", pollError);
//           clearInterval(webcamPollingIntervalRef.current);
//           webcamPollingIntervalRef.current = null;
//           setWebcamStatus("Webcam polling encountered an error.");
//           resetAllStates(); 
//         }
//       }, 1000); 

//     } catch (error) {
//       console.error("Webcam start error:", error);
//       setWebcamStatus("Failed to start webcam detection: " + error.message);
//       resetAllStates(); 
//     }
//   };

//   const handleStopWebcam = async () => {
//     try {
//       const response = await fetch("http://127.0.0.1:8000/webcam/stop/");
//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(`Failed to stop webcam: ${errorText}`);
//       }

//       const data = await response.json();
//       setWebcamStatus(data.message || "Webcam detection stopped.");

//       if (webcamPollingIntervalRef.current) {
//         clearInterval(webcamPollingIntervalRef.current);
//         webcamPollingIntervalRef.current = null;
//       }
//       resetAllStates(); 
//     } catch (error) {
//       console.error("Webcam stop error:", error);
//       setWebcamStatus("Failed to stop webcam detection: " + error.message);
//     }
//   };


//   return (
//     <div style={styles.dashboardContainer}>
//       <nav style={styles.navbar}>
//         <div style={styles.logo}>
//           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
//           SkyScan
//         </div>
//         <ul style={styles.navList}>
//           <li><a href="/home" style={styles.navLink}>Home</a></li>
//           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
//           <li><a href="/home" style={styles.navLink}>Services</a></li>
//           <li><a href="/home" style={styles.navLink}>Contact</a></li>
//           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
//         </ul>
//       </nav>

//       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

//       <div style={styles.timeBox}>
//         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
//         <p style={styles.dateText}>{time.toDateString()}</p>
//       </div>

//       <div style={styles.dashboardGrid}>
//         <div style={{ ...styles.card, ...styles.uploadSection }}>
//           <UploadCloud size={48} style={styles.uploadIcon} />
//           <input
//             type="file"
//             accept="image/*,video/*"
//             onChange={handleFileUpload}
//             style={styles.fileInput}
//             id="fileInput"
//           />

//           <label htmlFor="fileInput" style={styles.uploadLabel}>
//             Upload Image/Video
//           </label>

//           <button
//             onClick={handleStartWebcam}
//             style={{
//               ...styles.uploadLabel,
//               border: "none",
//               backgroundColor: "#00a8cc",
//               color: "white",
//               marginTop: "10px",
//               textAlign: "center",
//             }}
//           >
//             Start Webcam Detection
//           </button>
//           <button
//             onClick={handleStopWebcam}
//             style={{
//               ...styles.uploadLabel,
//               border: "none",
//               backgroundColor: "#cc0000",
//               color: "white",
//               marginTop: "10px",
//               textAlign: "center",
//             }}
//           >
//             Stop Webcam Detection
//           </button>

//           {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
//         </div>

//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Input</h2>
//           {webcamInputUrl ? (
//             <img src={webcamInputUrl} alt="Webcam Input Stream" style={styles.mediaPreview} key={webcamInputUrl} />
//           ) : inputVideo ? (
//             <video src={inputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
//           ) : inputFile ? (
//             <img src={inputFile} alt="Uploaded Input" style={styles.mediaPreview} />
//           ) : (
//             <p style={styles.placeholderText}>No input selected</p>
//           )}
//         </div>

//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Output</h2>
//           {outputVideo ? ( 
//             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
//           ) : outputFile ? ( 
//             <img src={outputFile} alt="Webcam Output Stream" style={styles.mediaPreview} key={outputFile} />
//           ) : (
//             <p style={styles.placeholderText}>No output generated</p>
//           )}
//         </div>
//       </div>

//       <div style={styles.dashboardGrid}>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
//           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
//           <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p>

//           <GaugeChart
//             id="fps-gauge"
//             nrOfLevels={30}
//             percent={Math.min(fps / 60, 1)}
//             colors={["#ff0000", "#ffa500", "#00ff00"]}
//             arcWidth={0.3}
//             textColor="white"
//             animate={false}
//             needleColor="#ffffff"
//             needleBaseColor="#ffffff"
//           />
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Density Map</h2>
//           {/* Displays density map stream for webcam, or static density map for uploaded image */}
//           {outputVideo ? ( 
//             <p style={styles.placeholderText}>Density map not available for uploaded video</p>
//           ) : densityFile ? (
//             <img src={densityFile} alt="Density Map" style={styles.mediaPreview} key={densityFile} />
//           ) : (
//             <p style={styles.placeholderText}>No data</p>
//           )}
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Optimized Output</h2>
//           {/* Displays SAHI-processed stream for webcam, or static SAHI-processed image for uploaded image */}
//           {outputVideo ? (
//             <p style={styles.placeholderText}>Optimized output not available for uploaded video</p>
//           ) : optimizedOutputFile ? (
//             <img src={optimizedOutputFile} alt="Optimized Output" style={styles.mediaPreview} key={optimizedOutputFile} />
//           ) : (
//             <p style={styles.placeholderText}>No output generated</p>
//           )}
//         </div>
//       </div>

//       <div style={styles.dashboardGrid}>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
//           {showGraph && lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//           {showGraph && scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
//           <div style={{ width: "340px", height: "340px" }}>
//             {showGraph && pieChartData.labels.length > 0 ? (
//               <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
//             ) : (
//               <p style={{ color: "gray" }}>No data available</p>
//             )}
//           </div>
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
//           {showGraph && barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//           {showGraph && scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//         </div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//     navbar: {
//       display: "flex",
//       justifyContent: "flex-start",
//       alignItems: "center",
//       backgroundColor: "#1e1e2f",
//       padding: "15px 20px",
//       position: "fixed",
//       width: "110%",
//       left: 0,
//       top: 0,
//       zIndex: 1000,
//       borderTopLeftRadius: "10px",
//     },
    
//     logo: {
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       color: "white",
//       fontSize: "24px",
//       fontWeight: "bold",
//       marginRight: "auto",
//     },
    
//     logoImage: {
//       width: "40px",
//       height: "40px",
//       borderRadius: "50%",
//       border: "2px solid white",
//       objectFit: "cover",
//     },
    
//     navList: {
//       listStyle: "none",
//       display: "flex",
//       gap: "20px",
//       marginRight: "125px",
//     },
    
//     navItem: {
//       display: "inline",
//     },
    
//     navLink: {
//       textDecoration: "none",
//       color: "white",
//       fontWeight: "bold",
//       gap: "30px",
//     },
    
//     dashboardContainer: {
//       minHeight: "100vh",
//       backgroundColor: "#1a1a2e",
//       color: "white",
//       padding: "20px",
//       marginTop: "70px",
//     },
    
//     dashboardTitle: {
//       textAlign: "center",
//       fontSize: "24px",
//       fontWeight: "bold",
//       marginBottom: "20px",
//     },
    
//     timeBox: {
//       textAlign: "center",
//       backgroundColor: "#16213e",
//       padding: "20px",
//       borderRadius: "10px",
//       marginBottom: "20px",
//     },
    
//     timeText: {
//       fontSize: "32px",
//       fontWeight: "bold",
//       color: "#00a8cc",
//     },
    
//     dateText: {
//       fontSize: "18px",
//       color: "#d1d1d1",
//     },
    
//     dashboardGrid: {
//       display: "grid",
//       gridTemplateColumns: "repeat(3, 1fr)",
//       gap: "20px",
//       marginBottom: "20px",
//     },
    
//     card: {
//       backgroundColor: "#16213e",
//       padding: "20px",
//       borderRadius: "10px",
//       textAlign: "center",
//     },
    
//     uploadSection: {
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//     },
    
//     uploadIcon: {
//       color: "#00a8cc",
//       marginBottom: "10px",
//     },
    
//     uploadLabel: {
//       backgroundColor: "#00a8cc",
//       padding: "10px",
//       borderRadius: "5px",
//       cursor: "pointer",
//       width: "fit-content",
//       display: "block",
//     },
    
//     fileInput: {
//       display: "none",
//     },
    
//     mediaPreview: {
//       width: "100%",
//       borderRadius: "10px",
//     },
    
//     placeholderText: {
//       color: "gray",
//     },
    
//     vehicleCount: {
//       fontSize: "24px",
//       fontWeight: "bold",
//       color: "#00a8cc",
//     },
    
//     fpsText: {
//       fontSize: "18px",
//       fontWeight: "bold",
//       color: "#ffcd56",
//     },
//   };
// export default Dashboard;



// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { UploadCloud } from "lucide-react";
// import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
// import "chart.js/auto";
// import GaugeChart from "react-gauge-chart";
// import { Link } from "react-router-dom";
// import logo from "../images/drone1.png";

// const Dashboard = () => {
//   const [inputFile, setInputFile] = useState(null); // For uploaded image preview
//   const [inputVideo, setInputVideo] = useState(null); // For uploaded video preview
//   const [outputFile, setOutputFile] = useState(null); // Used for processed image or processed webcam stream URL
//   const [outputVideo, setOutputVideo] = useState(null); // For processed output video
//   const [webcamInputUrl, setWebcamInputUrl] = useState(null); // Raw webcam input stream URL
//   const [optimizedOutputFile, setOptimizedOutputFile] = useState(null); // Will point to Heatmap of Object Centers stream/image
//   const [densityFile, setDensityFile] = useState(null); // Will point to density map stream/image
//   const [webcamStatus, setWebcamStatus] = useState("");
//   const [time, setTime] = useState(new Date());
//   const [vehicleCount, setVehicleCount] = useState(0);
//   const [fps, setFps] = useState(0);

//   const [showGraph, setShowGraph] = useState(false);
//   const [lineChartData, setLineChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: "Traffic Flow",
//         data: [],
//         borderColor: "blue",
//         backgroundColor: "rgba(0, 0, 255, 0.1)",
//         tension: 0.4,
//       },
//     ],
//   });
//   const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: "Congestion Dots",
//         data: [],
//         backgroundColor: "red",
//         pointRadius: 5,
//       },
//     ],
//   });
//   const [barChartData, setBarChartData] = useState({
//     labels: ["Low", "Medium", "High"],
//     datasets: [
//       {
//         label: "Traffic Levels",
//         data: [0, 0, 0],
//         backgroundColor: ["green", "yellow", "red"],
//       },
//     ],
//   });
//   const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
//     labels: [],
//     datasets: [
//       {
//         label: "Congestion Dots",
//         data: [],
//         backgroundColor: "blue",
//         pointRadius: 5,
//       },
//     ],
//   });
//   const [pieChartData, setPieChartData] = useState({
//     labels: [],
//     datasets: [{ data: [], backgroundColor: [] }],
//   });

//   const webcamPollingIntervalRef = useRef(null);

//   useEffect(() => {
//     const timer = setInterval(() => setTime(new Date()), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const updateChartData = useCallback((data) => {
//     const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

//     setVehicleCount(vehicle_count);
//     setFps(fps);

//     const pieLabels = Object.keys(vehicle_types);
//     const pieCounts = Object.values(vehicle_types);
//     const pieColors = pieLabels.map((_, i) =>
//       `hsl(${i * 60 + 30}, 70%, 50%)`
//     );
//     setPieChartData({
//       labels: pieLabels,
//       datasets: [
//         {
//           data: pieCounts,
//           backgroundColor: pieColors,
//           borderColor: "rgba(255, 255, 255, 0.8)",
//           borderWidth: 1,
//         },
//       ],
//     });

//     setLineChartData(prevData => {
//         const newLabels = [];
//         const newData = [];
//         const maxPoints = 15;

//         const combinedTrafficFlowData = [...prevData.datasets[0].data.map((_, i) => ({ time: prevData.labels[i], count: prevData.datasets[0].data[i] })), ...traffic_flow_data];
        
//         combinedTrafficFlowData.slice(-maxPoints).forEach(point => {
//             newLabels.push(point.time);
//             newData.push(point.count);
//         });

//         return {
//             labels: newLabels,
//             datasets: [{ ...prevData.datasets[0], data: newData }],
//         };
//     });

//     setScatterFlowDotsChartData(prevData => {
//         const newScatterData = [];
//         const maxPoints = 20;

//         const combinedScatterData = [...prevData.datasets[0].data, ...traffic_flow_data.map((point, index) => ({ x: prevData.datasets[0].data.length + index, y: point.count }))];
        
//         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

//         return {
//             ...prevData,
//             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
//         };
//     });

//     const lowCount = congestion_data.filter(item => item.level === "Low").length;
//     const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
//     const highCount = congestion_data.filter(item => item.level === "High").length;
    
//     setBarChartData(prevData => ({
//         ...prevData,
//         datasets: [{
//             ...prevData.datasets[0],
//             data: [lowCount, mediumCount, highCount]
//         }]
//     }));

//     setScatterCongestionChartData(prevData => {
//         const newScatterData = [];
//         const maxPoints = 30;

//         const combinedScatterData = [...prevData.datasets[0].data, ...congestion_data.map(item => {
//             let xValue;
//             if (item.level === "Low") xValue = 1;
//             else if (item.level === "Medium") xValue = 2;
//             else xValue = 3;
//             return { x: xValue + (Math.random() - 0.5) * 0.5, y: item.count + (Math.random() - 0.5) * 5 };
//         })];
        
//         combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

//         return {
//             ...prevData,
//             datasets: [{ ...prevData.datasets[0], data: newScatterData }],
//         };
//     });

//     setShowGraph(true);
//   }, []);

//   const resetAllStates = useCallback(() => {
//     setInputFile(null);
//     setInputVideo(null);
//     setOutputFile(null); 
//     setOutputVideo(null);
//     setWebcamInputUrl(null);
//     setOptimizedOutputFile(null); 
//     setDensityFile(null); 
//     setVehicleCount(0);
//     setFps(0);
//     setShowGraph(false);
//     setWebcamStatus("");
//     setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
//     setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
//     setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
//     setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
//     setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });
//   }, []);

//   const handleFileUpload = async (event) => {
//     if (webcamPollingIntervalRef.current) {
//         clearInterval(webcamPollingIntervalRef.current);
//         webcamPollingIntervalRef.current = null;
//     }
//     await fetch("http://127.0.0.1:8000/webcam/stop/");
    
//     resetAllStates(); 

//     const file = event.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);

//     const isVideo = file.type.startsWith('video/');

//     try {
//         if (isVideo) {
//             setInputVideo(URL.createObjectURL(file));
//         } else {
//             setInputFile(URL.createObjectURL(file));
//         }

//         const response = await fetch("http://127.0.0.1:8000/predict/", {
//             method: "POST",
//             body: formData,
//         });

//         if (!response.ok) {
//             const errorText = await response.text();
//             throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
//         }

//         const data = await response.json();
        
//         // Fetch and set the main output media (processed image or video)
//         const outputMediaResponse = await fetch(
//           `http://127.0.0.1:8000/get_media/?path=${data.output_media_path}`
//         );
//         if (!outputMediaResponse.ok) {
//           throw new Error(`Failed to fetch output media: ${outputMediaResponse.status}`);
//         }
//         const outputMediaBlob = await outputMediaResponse.blob();
//         const outputMediaUrl = URL.createObjectURL(outputMediaBlob);

//         if (data.media_type === "video") {
//             setOutputVideo(outputMediaUrl);
//             // For uploaded videos, Heatmap of Object Centers and density map are not generated per frame in the predict endpoint.
//             // So, clear these states to avoid showing old data or broken images.
//             setDensityFile(null); 
//             setOptimizedOutputFile(null); 
//         } else { // For image uploads
//             setOutputFile(outputMediaUrl); // Set the processed image with standard YOLO bounding boxes
            
//             // Fetch and set the density map specifically for the uploaded image
//             if (data.density_map_path) {
//                 const densityMapResponse = await fetch(
//                     `http://127.0.0.1:8000/get_media/?path=${data.density_map_path}`
//                 );
//                 if (!densityMapResponse.ok) {
//                     console.warn(`Failed to fetch density map: ${densityMapResponse.status}`);
//                     setDensityFile(null); // Set to null if fetching failed
//                 } else {
//                     const densityMapBlob = await densityMapResponse.blob();
//                     setDensityFile(URL.createObjectURL(densityMapBlob));
//                 }
//             } else {
//                 setDensityFile(null); // No density map path provided for this image
//             }
            
//             // Fetch and set the Heatmap of Object Centers for the uploaded image
//             if (data.optimized_output_path) {
//                 const optimizedOutputResponse = await fetch(
//                     `http://127.0.0.1:8000/get_media/?path=${data.optimized_output_path}`
//                 );
//                 if (!optimizedOutputResponse.ok) {
//                     console.warn(`Failed to fetch optimized output: ${optimizedOutputResponse.status}`);
//                     setOptimizedOutputFile(null); // Set to null if fetching failed
//                 } else {
//                     const optimizedOutputBlob = await optimizedOutputResponse.blob();
//                     setOptimizedOutputFile(URL.createObjectURL(optimizedOutputBlob));
//                 }
//             } else {
//                 setOptimizedOutputFile(null); // No optimized output path provided for this image
//             }
//         }

//         updateChartData(data); 

//     } catch (error) {
//         console.error("File processing error:", error);
//         alert(`Error processing file: ${error.message}`);
//         resetAllStates(); 
//     }
//   };

//   const handleStartWebcam = async () => {
//     if (webcamPollingIntervalRef.current) {
//         clearInterval(webcamPollingIntervalRef.current);
//         webcamPollingIntervalRef.current = null;
//     }
//     await fetch("http://127.0.0.1:8000/webcam/stop/");
    
//     resetAllStates(); 
    
//     // Set webcam input URL to the streaming endpoint IMMEDIATELY
//     const inputVideoStreamUrl = "http://127.0.0.1:8000/webcam/input_stream/";
//     setWebcamInputUrl(inputVideoStreamUrl);

//     // Set the main output stream URL
//     const outputVideoStreamUrl = "http://127.0.0.1:8000/webcam/output_stream/";
//     setOutputFile(outputVideoStreamUrl); 

//     // Set the DENSITY MAP stream URL
//     const densityMapStreamUrl = "http://127.0.0.1:8000/webcam/density_map_stream/";
//     setDensityFile(densityMapStreamUrl); 

//     // Set the Heatmap of Object Centers stream URL
//     const optimizedOutputSteamUrl = "http://127.0.0.1:8000/webcam/optimized_output_stream/";
//     setOptimizedOutputFile(optimizedOutputSteamUrl); 

//     try {
//       const response = await fetch("http://127.0.0.1:8000/webcam/start/");
//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(`Failed to start webcam backend process: ${errorText}`);
//       }

//       const data = await response.json();
//       setWebcamStatus(data.message || "Webcam detection started.");

//       webcamPollingIntervalRef.current = setInterval(async () => {
//         try {
//           const statusResponse = await fetch("http://127.0.0.1:8000/webcam/status/");
//           if (!statusResponse.ok) {
//             console.error("Failed to fetch webcam status. Stopping polling.");
//             clearInterval(webcamPollingIntervalRef.current);
//             webcamPollingIntervalRef.current = null;
//             setWebcamStatus("Webcam polling failed or stopped unexpectedly.");
//             return;
//           }
//           const statusData = await statusResponse.json();

//           if (statusData.running) {
//             updateChartData(statusData);
//           } else {
//             setWebcamStatus("Webcam detection stopped by backend.");
//             clearInterval(webcamPollingIntervalRef.current);
//             webcamPollingIntervalRef.current = null;
//             resetAllStates(); 
//           }

//         } catch (pollError) {
//           console.error("Error during webcam status polling:", pollError);
//           clearInterval(webcamPollingIntervalRef.current);
//           webcamPollingIntervalRef.current = null;
//           setWebcamStatus("Webcam polling encountered an error.");
//           resetAllStates(); 
//         }
//       }, 1000); 

//     } catch (error) {
//       console.error("Webcam start error:", error);
//       setWebcamStatus("Failed to start webcam detection: " + error.message);
//       resetAllStates(); 
//     }
//   };

//   const handleStopWebcam = async () => {
//     try {
//       const response = await fetch("http://127.0.0.1:8000/webcam/stop/");
//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(`Failed to stop webcam: ${errorText}`);
//       }

//       const data = await response.json();
//       setWebcamStatus(data.message || "Webcam detection stopped.");

//       if (webcamPollingIntervalRef.current) {
//         clearInterval(webcamPollingIntervalRef.current);
//         webcamPollingIntervalRef.current = null;
//       }
//       resetAllStates(); 
//     } catch (error) {
//       console.error("Webcam stop error:", error);
//       setWebcamStatus("Failed to stop webcam detection: " + error.message);
//     }
//   };


//   return (
//     <div style={styles.dashboardContainer}>
//       <nav style={styles.navbar}>
//         <div style={styles.logo}>
//           <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
//           SkyScan
//         </div>
//         <ul style={styles.navList}>
//           <li><a href="/home" style={styles.navLink}>Home</a></li>
//           <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
//           <li><a href="/home" style={styles.navLink}>Services</a></li>
//           <li><a href="/home" style={styles.navLink}>Contact</a></li>
//           <li><Link to="/" style={styles.navLink}>Logout</Link></li>
//         </ul>
//       </nav>

//       <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

//       <div style={styles.timeBox}>
//         <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
//         <p style={styles.dateText}>{time.toDateString()}</p>
//       </div>

//       <div style={styles.dashboardGrid}>
//         <div style={{ ...styles.card, ...styles.uploadSection }}>
//           <UploadCloud size={48} style={styles.uploadIcon} />
//           <input
//             type="file"
//             accept="image/*,video/*"
//             onChange={handleFileUpload}
//             style={styles.fileInput}
//             id="fileInput"
//           />

//           <label htmlFor="fileInput" style={styles.uploadLabel}>
//             Upload Image/Video
//           </label>

//           <button
//             onClick={handleStartWebcam}
//             style={{
//               ...styles.uploadLabel,
//               border: "none",
//               backgroundColor: "#00a8cc",
//               color: "white",
//               marginTop: "10px",
//               textAlign: "center",
//             }}
//           >
//             Start Webcam Detection
//           </button>
//           <button
//             onClick={handleStopWebcam}
//             style={{
//               ...styles.uploadLabel,
//               border: "none",
//               backgroundColor: "#cc0000",
//               color: "white",
//               marginTop: "10px",
//               textAlign: "center",
//             }}
//           >
//             Stop Webcam Detection
//           </button>

//           {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
//         </div>

//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Input</h2>
//           {webcamInputUrl ? (
//             <img src={webcamInputUrl} alt="Webcam Input Stream" style={styles.mediaPreview} key={webcamInputUrl} />
//           ) : inputVideo ? (
//             <video src={inputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
//           ) : inputFile ? (
//             <img src={inputFile} alt="Uploaded Input" style={styles.mediaPreview} />
//           ) : (
//             <p style={styles.placeholderText}>No input selected</p>
//           )}
//         </div>

//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Output</h2>
//           {outputVideo ? ( 
//             <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
//           ) : outputFile ? ( 
//             <img src={outputFile} alt="Webcam Output Stream" style={styles.mediaPreview} key={outputFile} />
//           ) : (
//             <p style={styles.placeholderText}>No output generated</p>
//           )}
//         </div>
//       </div>

//       <div style={styles.dashboardGrid}>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
//           <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
//           <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p>

//           <GaugeChart
//             id="fps-gauge"
//             nrOfLevels={30}
//             percent={Math.min(fps / 60, 1)}
//             colors={["#ff0000", "#ffa500", "#00ff00"]}
//             arcWidth={0.3}
//             textColor="white"
//             animate={false}
//             needleColor="#ffffff"
//             needleBaseColor="#ffffff"
//           />
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Density Map</h2>
//           {/* Displays density map stream for webcam, or static density map for uploaded image */}
//           {outputVideo ? ( 
//             <p style={styles.placeholderText}>Density map not available for uploaded video</p>
//           ) : densityFile ? (
//             <img src={densityFile} alt="Density Map" style={styles.mediaPreview} key={densityFile} />
//           ) : (
//             <p style={styles.placeholderText}>No data</p>
//           )}
//         </div>
//         <div style={styles.card}>
//           {/* Changed label for the optimized output */}
//           <h2 style={styles.cardTitle}>Heatmap of Object Centers</h2> 
//           {/* Displays Heatmap of Object Centers stream for webcam, or static image for uploaded image */}
//           {outputVideo ? (
//             <p style={styles.placeholderText}>Heatmap not available for uploaded video</p>
//           ) : optimizedOutputFile ? (
//             <img src={optimizedOutputFile} alt="Heatmap of Object Centers" style={styles.mediaPreview} key={optimizedOutputFile} /> 
//           ) : (
//             <p style={styles.placeholderText}>No output generated</p>
//           )}
//         </div>
//       </div>

//       <div style={styles.dashboardGrid}>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
//           {showGraph && lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//           {showGraph && scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
//           <div style={{ width: "340px", height: "340px" }}>
//             {showGraph && pieChartData.labels.length > 0 ? (
//               <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
//             ) : (
//               <p style={{ color: "gray" }}>No data available</p>
//             )}
//           </div>
//         </div>
//         <div style={styles.card}>
//           <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
//           {showGraph && barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//           {showGraph && scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
//         </div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//     navbar: {
//       display: "flex",
//       justifyContent: "flex-start",
//       alignItems: "center",
//       backgroundColor: "#1e1e2f",
//       padding: "15px 20px",
//       position: "fixed",
//       width: "110%",
//       left: 0,
//       top: 0,
//       zIndex: 1000,
//       borderTopLeftRadius: "10px",
//     },
    
//     logo: {
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       color: "white",
//       fontSize: "24px",
//       fontWeight: "bold",
//       marginRight: "auto",
//     },
    
//     logoImage: {
//       width: "40px",
//       height: "40px",
//       borderRadius: "50%",
//       border: "2px solid white",
//       objectFit: "cover",
//     },
    
//     navList: {
//       listStyle: "none",
//       display: "flex",
//       gap: "20px",
//       marginRight: "125px",
//     },
    
//     navItem: {
//       display: "inline",
//     },
    
//     navLink: {
//       textDecoration: "none",
//       color: "white",
//       fontWeight: "bold",
//       gap: "30px",
//     },
    
//     dashboardContainer: {
//       minHeight: "100vh",
//       backgroundColor: "#1a1a2e",
//       color: "white",
//       padding: "20px",
//       marginTop: "70px",
//     },
    
//     dashboardTitle: {
//       textAlign: "center",
//       fontSize: "24px",
//       fontWeight: "bold",
//       marginBottom: "20px",
//     },
    
//     timeBox: {
//       textAlign: "center",
//       backgroundColor: "#16213e",
//       padding: "20px",
//       borderRadius: "10px",
//       marginBottom: "20px",
//     },
    
//     timeText: {
//       fontSize: "32px",
//       fontWeight: "bold",
//       color: "#00a8cc",
//     },
    
//     dateText: {
//       fontSize: "18px",
//       color: "#d1d1d1",
//     },
    
//     dashboardGrid: {
//       display: "grid",
//       gridTemplateColumns: "repeat(3, 1fr)",
//       gap: "20px",
//       marginBottom: "20px",
//     },
    
//     card: {
//       backgroundColor: "#16213e",
//       padding: "20px",
//       borderRadius: "10px",
//       textAlign: "center",
//     },
    
//     uploadSection: {
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       justifyContent: "center",
//     },
    
//     uploadIcon: {
//       color: "#00a8cc",
//       marginBottom: "10px",
//     },
    
//     uploadLabel: {
//       backgroundColor: "#00a8cc",
//       padding: "10px",
//       borderRadius: "5px",
//       cursor: "pointer",
//       width: "fit-content",
//       display: "block",
//     },
    
//     fileInput: {
//       display: "none",
//     },
    
//     mediaPreview: {
//       width: "100%",
//       borderRadius: "10px",
//     },
    
//     placeholderText: {
//       color: "gray",
//     },
    
//     vehicleCount: {
//       fontSize: "24px",
//       fontWeight: "bold",
//       color: "#00a8cc",
//     },
    
//     fpsText: {
//       fontSize: "18px",
//       fontWeight: "bold",
//       color: "#ffcd56",
//     },
//   };
// export default Dashboard;


import React, { useState, useEffect, useCallback, useRef } from "react";
import { UploadCloud } from "lucide-react";
import { Bar, Pie, Line, Scatter } from "react-chartjs-2";
import "chart.js/auto";
import GaugeChart from "react-gauge-chart";
import { Link } from "react-router-dom";
import logo from "../images/drone1.png";

const Dashboard = () => {
  const [inputFile, setInputFile] = useState(null); // For uploaded image preview
  const [inputVideo, setInputVideo] = useState(null); // For uploaded video preview
  const [outputFile, setOutputFile] = useState(null); // Used for processed image or processed webcam stream URL
  const [outputVideo, setOutputVideo] = useState(null); // For processed output video
  const [webcamInputUrl, setWebcamInputUrl] = useState(null); // Raw webcam input stream URL
  const [optimizedOutputFile, setOptimizedOutputFile] = useState(null); // Will point to Heatmap of Object Centers stream/image
  const [dottedDiagramFile, setDottedDiagramFile] = useState(null); // Will point to dotted diagram stream/image (formerly density map)
  const [webcamStatus, setWebcamStatus] = useState("");
  const [time, setTime] = useState(new Date());
  const [vehicleCount, setVehicleCount] = useState(0);
  const [fps, setFps] = useState(0);

  const [showGraph, setShowGraph] = useState(false);
  const [lineChartData, setLineChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Traffic Flow",
        data: [],
        borderColor: "blue",
        backgroundColor: "rgba(0, 0, 255, 0.1)",
        tension: 0.4,
      },
    ],
  });
  const [scatterFlowDotsChartData, setScatterFlowDotsChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Congestion Dots",
        data: [],
        backgroundColor: "red",
        pointRadius: 5,
      },
    ],
  });
  const [barChartData, setBarChartData] = useState({
    labels: ["Low", "Medium", "High"],
    datasets: [
      {
        label: "Traffic Levels",
        data: [0, 0, 0],
        backgroundColor: ["green", "yellow", "red"],
      },
    ],
  });
  const [scatterCongestionChartData, setScatterCongestionChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Congestion Dots",
        data: [],
        backgroundColor: "blue",
        pointRadius: 5,
      },
    ],
  });
  const [pieChartData, setPieChartData] = useState({
    labels: [],
    datasets: [{ data: [], backgroundColor: [] }],
  });

  const webcamPollingIntervalRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const updateChartData = useCallback((data) => {
    const { vehicle_count, fps, vehicle_types, traffic_flow_data, congestion_data } = data;

    setVehicleCount(vehicle_count);
    setFps(fps);

    const pieLabels = Object.keys(vehicle_types);
    const pieCounts = Object.values(vehicle_types);
    const pieColors = pieLabels.map((_, i) =>
      `hsl(${i * 60 + 30}, 70%, 50%)`
    );
    setPieChartData({
      labels: pieLabels,
      datasets: [
        {
          data: pieCounts,
          backgroundColor: pieColors,
          borderColor: "rgba(255, 255, 255, 0.8)",
          borderWidth: 1,
        },
      ],
    });

    setLineChartData(prevData => {
        const newLabels = [];
        const newData = [];
        const maxPoints = 15;

        const combinedTrafficFlowData = [...prevData.datasets[0].data.map((_, i) => ({ time: prevData.labels[i], count: prevData.datasets[0].data[i] })), ...traffic_flow_data];
        
        combinedTrafficFlowData.slice(-maxPoints).forEach(point => {
            newLabels.push(point.time);
            newData.push(point.count);
        });

        return {
            labels: newLabels,
            datasets: [{ ...prevData.datasets[0], data: newData }],
        };
    });

    setScatterFlowDotsChartData(prevData => {
        const newScatterData = [];
        const maxPoints = 20;

        const combinedScatterData = [...prevData.datasets[0].data, ...traffic_flow_data.map((point, index) => ({ x: prevData.datasets[0].data.length + index, y: point.count }))];
        
        combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

        return {
            ...prevData,
            datasets: [{ ...prevData.datasets[0], data: newScatterData }],
        };
    });

    const lowCount = congestion_data.filter(item => item.level === "Low").length;
    const mediumCount = congestion_data.filter(item => item.level === "Medium").length;
    const highCount = congestion_data.filter(item => item.level === "High").length;
    
    setBarChartData(prevData => ({
        ...prevData,
        datasets: [{
            ...prevData.datasets[0],
            data: [lowCount, mediumCount, highCount]
        }]
    }));

    setScatterCongestionChartData(prevData => {
        const newScatterData = [];
        const maxPoints = 30;

        const combinedScatterData = [...prevData.datasets[0].data, ...congestion_data.map(item => {
            let xValue;
            if (item.level === "Low") xValue = 1;
            else if (item.level === "Medium") xValue = 2;
            else xValue = 3;
            return { x: xValue + (Math.random() - 0.5) * 0.5, y: item.count + (Math.random() - 0.5) * 5 };
        })];
        
        combinedScatterData.slice(-maxPoints).forEach(point => newScatterData.push(point));

        return {
            ...prevData,
            datasets: [{ ...prevData.datasets[0], data: newScatterData }],
        };
    });

    setShowGraph(true);
  }, []);

  const resetAllStates = useCallback(() => {
    setInputFile(null);
    setInputVideo(null);
    setOutputFile(null); 
    setOutputVideo(null);
    setWebcamInputUrl(null);
    setOptimizedOutputFile(null); 
    setDottedDiagramFile(null); // Renamed state
    setVehicleCount(0);
    setFps(0);
    setShowGraph(false);
    setWebcamStatus("");
    setPieChartData({ labels: [], datasets: [{ data: [], backgroundColor: [] }] });
    setLineChartData({ labels: [], datasets: [{ label: "Traffic Flow", data: [], borderColor: "blue", backgroundColor: "rgba(0, 0, 255, 0.1)", tension: 0.4 }] });
    setScatterFlowDotsChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "red", pointRadius: 5 }] });
    setBarChartData({ labels: ["Low", "Medium", "High"], datasets: [{ label: "Traffic Levels", data: [0, 0, 0], backgroundColor: ["green", "yellow", "red"] }] });
    setScatterCongestionChartData({ labels: [], datasets: [{ label: "Congestion Dots", data: [], backgroundColor: "blue", pointRadius: 5 }] });
  }, []);

  const handleFileUpload = async (event) => {
    if (webcamPollingIntervalRef.current) {
        clearInterval(webcamPollingIntervalRef.current);
        webcamPollingIntervalRef.current = null;
    }
    await fetch("http://127.0.0.1:8000/webcam/stop/");
    
    resetAllStates(); 

    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const isVideo = file.type.startsWith('video/');

    try {
        if (isVideo) {
            setInputVideo(URL.createObjectURL(file));
        } else {
            setInputFile(URL.createObjectURL(file));
        }

        const response = await fetch("http://127.0.0.1:8000/predict/", {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        
        // Fetch and set the main output media (processed image or video)
        const outputMediaResponse = await fetch(
          `http://127.0.0.1:8000/get_media/?path=${data.output_media_path}`
        );
        if (!outputMediaResponse.ok) {
          throw new Error(`Failed to fetch output media: ${outputMediaResponse.status}`);
        }
        const outputMediaBlob = await outputMediaResponse.blob();
        const outputMediaUrl = URL.createObjectURL(outputMediaBlob);

        if (data.media_type === "video") {
            setOutputVideo(outputMediaUrl);
            // For uploaded videos, Heatmap of Object Centers and dotted diagram are not generated per frame in the predict endpoint.
            // So, clear these states to avoid showing old data or broken images.
            setDottedDiagramFile(null); // Updated state
            setOptimizedOutputFile(null); 
        } else { // For image uploads
            setOutputFile(outputMediaUrl); // Set the processed image with standard YOLO bounding boxes
            
            // Fetch and set the dotted diagram specifically for the uploaded image
            if (data.dotted_diagram_path) { // Updated path name
                const dottedDiagramResponse = await fetch(
                    `http://127.0.0.1:8000/get_media/?path=${data.dotted_diagram_path}` // Updated path name
                );
                if (!dottedDiagramResponse.ok) {
                    console.warn(`Failed to fetch dotted diagram: ${dottedDiagramResponse.status}`);
                    setDottedDiagramFile(null); // Set to null if fetching failed
                } else {
                    const dottedDiagramBlob = await dottedDiagramResponse.blob();
                    setDottedDiagramFile(URL.createObjectURL(dottedDiagramBlob)); // Updated state
                }
            } else {
                setDottedDiagramFile(null); // No dotted diagram path provided for this image
            }
            
            // Fetch and set the Heatmap of Object Centers for the uploaded image
            if (data.optimized_output_path) {
                const optimizedOutputResponse = await fetch(
                    `http://127.0.0.1:8000/get_media/?path=${data.optimized_output_path}`
                );
                if (!optimizedOutputResponse.ok) {
                    console.warn(`Failed to fetch optimized output: ${optimizedOutputResponse.status}`);
                    setOptimizedOutputFile(null); // Set to null if fetching failed
                } else {
                    const optimizedOutputBlob = await optimizedOutputResponse.blob();
                    setOptimizedOutputFile(URL.createObjectURL(optimizedOutputBlob));
                }
            } else {
                setOptimizedOutputFile(null); // No optimized output path provided for this image
            }
        }

        updateChartData(data); 

    } catch (error) {
        console.error("File processing error:", error);
        alert(`Error processing file: ${error.message}`);
        resetAllStates(); 
    }
  };

  const handleStartWebcam = async () => {
    if (webcamPollingIntervalRef.current) {
        clearInterval(webcamPollingIntervalRef.current);
        webcamPollingIntervalRef.current = null;
    }
    await fetch("http://127.0.0.1:8000/webcam/stop/");
    
    resetAllStates(); 
    
    // Set webcam input URL to the streaming endpoint IMMEDIATELY
    const inputVideoStreamUrl = "http://127.0.0.1:8000/webcam/input_stream/";
    setWebcamInputUrl(inputVideoStreamUrl);

    // Set the main output stream URL
    const outputVideoStreamUrl = "http://127.0.0.1:8000/webcam/output_stream/";
    setOutputFile(outputVideoStreamUrl); 

    // Set the DOTTED DIAGRAM stream URL (updated endpoint)
    const dottedDiagramStreamUrl = "http://127.0.0.1:8000/webcam/dotted_diagram_stream/";
    setDottedDiagramFile(dottedDiagramStreamUrl); // Updated state

    // Set the Heatmap of Object Centers stream URL
    const optimizedOutputSteamUrl = "http://127.0.0.1:8000/webcam/optimized_output_stream/";
    setOptimizedOutputFile(optimizedOutputSteamUrl); 

    try {
      const response = await fetch("http://127.0.0.1:8000/webcam/start/");
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to start webcam backend process: ${errorText}`);
      }

      const data = await response.json();
      setWebcamStatus(data.message || "Webcam detection started.");

      webcamPollingIntervalRef.current = setInterval(async () => {
        try {
          const statusResponse = await fetch("http://127.0.0.1:8000/webcam/status/");
          if (!statusResponse.ok) {
            console.error("Failed to fetch webcam status. Stopping polling.");
            clearInterval(webcamPollingIntervalRef.current);
            webcamPollingIntervalRef.current = null;
            setWebcamStatus("Webcam polling failed or stopped unexpectedly.");
            return;
          }
          const statusData = await statusResponse.json();

          if (statusData.running) {
            updateChartData(statusData);
          } else {
            setWebcamStatus("Webcam detection stopped by backend.");
            clearInterval(webcamPollingIntervalRef.current);
            webcamPollingIntervalRef.current = null;
            resetAllStates(); 
          }

        } catch (pollError) {
          console.error("Error during webcam status polling:", pollError);
          clearInterval(webcamPollingIntervalRef.current);
          webcamPollingIntervalRef.current = null;
          setWebcamStatus("Webcam polling encountered an error.");
          resetAllStates(); 
        }
      }, 1000); 

    } catch (error) {
      console.error("Webcam start error:", error);
      setWebcamStatus("Failed to start webcam detection: " + error.message);
      resetAllStates(); 
    }
  };

  const handleStopWebcam = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/webcam/stop/");
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to stop webcam: ${errorText}`);
      }

      const data = await response.json();
      setWebcamStatus(data.message || "Webcam detection stopped.");

      if (webcamPollingIntervalRef.current) {
        clearInterval(webcamPollingIntervalRef.current);
        webcamPollingIntervalRef.current = null;
      }
      resetAllStates(); 
    } catch (error) {
      console.error("Webcam stop error:", error);
      setWebcamStatus("Failed to stop webcam detection: " + error.message);
    }
  };


  return (
    <div style={styles.dashboardContainer}>
      <nav style={styles.navbar}>
        <div style={styles.logo}>
          <img src={logo} alt="SkyScan Logo" style={styles.logoImage} />
          SkyScan
        </div>
        <ul style={styles.navList}>
          <li><a href="/home" style={styles.navLink}>Home</a></li>
          <li><Link to="/dashboard" style={styles.navLink}>About</Link></li>
          <li><a href="/home" style={styles.navLink}>Services</a></li>
          <li><a href="/home" style={styles.navLink}>Contact</a></li>
          <li><Link to="/" style={styles.navLink}>Logout</Link></li>
        </ul>
      </nav>

      <h1 style={styles.dashboardTitle}>AI UAV Traffic Monitoring Dashboard</h1>

      <div style={styles.timeBox}>
        <h2 style={styles.timeText}>{time.toLocaleTimeString()}</h2>
        <p style={styles.dateText}>{time.toDateString()}</p>
      </div>

      <div style={styles.dashboardGrid}>
        <div style={{ ...styles.card, ...styles.uploadSection }}>
          <UploadCloud size={48} style={styles.uploadIcon} />
          <input
            type="file"
            accept="image/*,video/*"
            onChange={handleFileUpload}
            style={styles.fileInput}
            id="fileInput"
          />

          <label htmlFor="fileInput" style={styles.uploadLabel}>
            Upload Image/Video
          </label>

          <button
            onClick={handleStartWebcam}
            style={{
              ...styles.uploadLabel,
              border: "none",
              backgroundColor: "#00a8cc",
              color: "white",
              marginTop: "10px",
              textAlign: "center",
            }}
          >
            Start Webcam Detection
          </button>
          <button
            onClick={handleStopWebcam}
            style={{
              ...styles.uploadLabel,
              border: "none",
              backgroundColor: "#cc0000",
              color: "white",
              marginTop: "10px",
              textAlign: "center",
            }}
          >
            Stop Webcam Detection
          </button>

          {webcamStatus && <p style={{ color: "#00a8cc", marginTop: "25px", fontWeight: "bold" }}>{webcamStatus}</p>}
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Input</h2>
          {webcamInputUrl ? (
            <img src={webcamInputUrl} alt="Webcam Input Stream" style={styles.mediaPreview} key={webcamInputUrl} />
          ) : inputVideo ? (
            <video src={inputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
          ) : inputFile ? (
            <img src={inputFile} alt="Uploaded Input" style={styles.mediaPreview} />
          ) : (
            <p style={styles.placeholderText}>No input selected</p>
          )}
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Output</h2>
          {outputVideo ? ( 
            <video src={outputVideo} controls autoPlay loop muted style={styles.mediaPreview} />
          ) : outputFile ? ( 
            <img src={outputFile} alt="Webcam Output Stream" style={styles.mediaPreview} key={outputFile} />
          ) : (
            <p style={styles.placeholderText}>No output generated</p>
          )}
        </div>
      </div>

      <div style={styles.dashboardGrid}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Vehicle Count & FPS</h2>
          <p style={styles.vehicleCount}>Vehicles: {vehicleCount}</p>
          <p style={styles.fpsText}>FPS: {fps.toFixed(2)}</p>

          <GaugeChart
            id="fps-gauge"
            nrOfLevels={30}
            percent={Math.min(fps / 60, 1)}
            colors={["#ff0000", "#ffa500", "#00ff00"]}
            arcWidth={0.3}
            textColor="white"
            animate={false}
            needleColor="#ffffff"
            needleBaseColor="#ffffff"
          />
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Traffic Scatter Map</h2> {/* Updated label */}
          {/* Displays dotted diagram stream for webcam, or static dotted diagram for uploaded image */}
          {outputVideo ? ( 
            <p style={styles.placeholderText}>Traffic Scatter Map not available for uploaded video</p> 
          ) : dottedDiagramFile ? ( // Updated state
            <img src={dottedDiagramFile} alt="Traffic Scatter Map" style={styles.mediaPreview} key={dottedDiagramFile} /> 
          ) : (
            <p style={styles.placeholderText}>No data</p>
          )}
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Heatmap</h2> 
          {/* Displays Heatmap of Object Centers stream for webcam, or static image for uploaded image */}
          {outputVideo ? (
            <p style={styles.placeholderText}>Heatmap not available for uploaded video</p>
          ) : optimizedOutputFile ? (
            <img src={optimizedOutputFile} alt="Heatmap of Object Centers" style={styles.mediaPreview} key={optimizedOutputFile} /> 
          ) : (
            <p style={styles.placeholderText}>No output generated</p>
          )}
        </div>
      </div>

      <div style={styles.dashboardGrid}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Traffic Flow Over Time</h2>
          {showGraph && lineChartData.labels.length > 0 ? (<Line data={lineChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
          {showGraph && scatterFlowDotsChartData.labels.length > 0 ? (<Scatter data={scatterFlowDotsChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Vehicle Type Distribution</h2>
          <div style={{ width: "340px", height: "340px" }}>
            {showGraph && pieChartData.labels.length > 0 ? (
              <Pie data={pieChartData} options={{ maintainAspectRatio: false, responsive: true, layout: { padding: 10 } }} />
            ) : (
              <p style={{ color: "gray" }}>No data available</p>
            )}
          </div>
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Traffic Congestion Levels</h2>
          {showGraph && barChartData.labels.length > 0 ? (<Bar data={barChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
          {showGraph && scatterCongestionChartData.labels.length > 0 ? (<Scatter data={scatterCongestionChartData} />) : (<p style={{ color: "gray" }}>No data available</p>)}
        </div>
      </div>
    </div>
  );
};

const styles = {
    navbar: {
      display: "flex",
      justifyContent: "flex-start",
      alignItems: "center",
      backgroundColor: "#1e1e2f",
      padding: "15px 20px",
      position: "fixed",
      width: "110%",
      left: 0,
      top: 0,
      zIndex: 1000,
      borderTopLeftRadius: "10px",
    },
    
    logo: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      color: "white",
      fontSize: "24px",
      fontWeight: "bold",
      marginRight: "auto",
    },
    
    logoImage: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      border: "2px solid white",
      objectFit: "cover",
    },
    
    navList: {
      listStyle: "none",
      display: "flex",
      gap: "20px",
      marginRight: "125px",
    },
    
    navItem: {
      display: "inline",
    },
    
    navLink: {
      textDecoration: "none",
      color: "white",
      fontWeight: "bold",
      gap: "30px",
    },
    
    dashboardContainer: {
      minHeight: "100vh",
      backgroundColor: "#1a1a2e",
      color: "white",
      padding: "20px",
      marginTop: "70px",
    },
    
    dashboardTitle: {
      textAlign: "center",
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "20px",
    },
    
    timeBox: {
      textAlign: "center",
      backgroundColor: "#16213e",
      padding: "20px",
      borderRadius: "10px",
      marginBottom: "20px",
    },
    
    timeText: {
      fontSize: "32px",
      fontWeight: "bold",
      color: "#00a8cc",
    },
    
    dateText: {
      fontSize: "18px",
      color: "#d1d1d1",
    },
    
    dashboardGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "20px",
      marginBottom: "20px",
    },
    
    card: {
      backgroundColor: "#16213e",
      padding: "20px",
      borderRadius: "10px",
      textAlign: "center",
    },
    
    uploadSection: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    },
    
    uploadIcon: {
      color: "#00a8cc",
      marginBottom: "10px",
    },
    
    uploadLabel: {
      backgroundColor: "#00a8cc",
      padding: "10px",
      borderRadius: "5px",
      cursor: "pointer",
      width: "fit-content",
      display: "block",
    },
    
    fileInput: {
      display: "none",
    },
    
    mediaPreview: {
      width: "100%",
      borderRadius: "10px",
    },
    
    placeholderText: {
      color: "gray",
    },
    
    vehicleCount: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#00a8cc",
    },
    
    fpsText: {
      fontSize: "18px",
      fontWeight: "bold",
      color: "#ffcd56",
    },
  };
export default Dashboard;