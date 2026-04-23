# 🚀 SkyScan: UAV-Based Smart City Surveillance System

SkyScan is an advanced UAV-based surveillance system designed to enhance urban traffic monitoring and public safety using deep learning and computer vision.

It improves detection accuracy in complex aerial environments by enhancing the YOLOv5n architecture and integrating state-of-the-art techniques for small object detection and real-time tracking.

---

## 📌 Problem Statement

Existing urban surveillance systems face several challenges:

- Low detection accuracy in complex environments  
- Difficulty in detecting small objects from aerial views  
- Blind spots and limited coverage  
- Lack of real-time tracking and density estimation  
- Poor integration for proactive safety systems  

---

## 💡 Proposed Solution

SkyScan addresses these issues by building on YOLOv5n with the following enhancements:

- ✅ Added **fourth detection scale (P6/64)** for better multi-scale detection  
- ✅ Integrated **CBAM (Convolutional Block Attention Module)** for feature refinement  
- ✅ Introduced **deeper C3 layers** for improved feature extraction  
- ✅ Applied **SAHI (Slicing Aided Hyper Inference)** to boost small object detection  
- ✅ Integrated **DeepSORT** for real-time multi-object tracking  
- ✅ Optimized model using **Post Training Quantization (FP16)** for edge deployment  

---

## 📊 Performance

SkyScan demonstrates improved performance over baseline models:

- 📈 **F1-Score improved from 0.30 → 0.35**  
- 🚀 Enhanced detection of small and occluded objects  
- 🎯 Real-time tracking and traffic density estimation  

---

## 🧠 Models Used

The following models were trained and compared:

- YOLOv5n (Base Model)
- YOLOv7n  
- YOLOv11m / YOLOv11x  
- YOLOv12n  

SkyScan builds upon YOLOv5n with architectural improvements.

---

## 🛰️ Dataset

### VisDrone-DET2019

SkyScan uses the **VisDrone-DET2019 dataset**, which is specifically designed for UAV-based vision tasks.

**Key Features:**
- Captured using drones in real-world urban environments  
- Complex scenes with:
  - Occlusion  
  - Scale variation  
  - Dense object distribution  
- Includes annotations for:
  - Pedestrians  
  - Vehicles  
  - Bicycles  
  - Other urban objects  

This dataset is widely used for benchmarking UAV surveillance models.

---

## ⚙️ Key Features

- Real-time object detection from aerial views  
- Multi-object tracking using DeepSORT  
- Small object detection using SAHI  
- Edge deployment optimized model (FP16)  
- Traffic density estimation  
- Smart city surveillance applications  

---

## 🛠️ Tech Stack

- Python  
- PyTorch  
- YOLOv5  
- OpenCV  
- DeepSORT  
- SAHI  
- FastAPI (for deployment)  

---

## 📦 Applications

- Smart city traffic monitoring  
- Public safety and surveillance  
- Crowd analysis  
- Urban planning insights  
- UAV-based real-time analytics  

---

## 📌 Future Work

- Integration with live UAV feeds  
- Deployment on edge devices (Jetson, Raspberry Pi)  
- Improved real-time analytics dashboard  
- Multi-modal sensor integration  

---

## 👩‍💻 Author

**Laraib Khalid**  
Web Application Developer | AI/ML Engineer | Researcher  

- GitHub: https://github.com/laraib776  

---

## ⭐ Acknowledgment

This work is based on research conducted using UAV datasets and modern deep learning techniques for advancing smart city surveillance systems.

---

## 📄 License

This project is for research and educational purposes.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
