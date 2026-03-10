# Privacy-First AI Companion (Proof of Concept)

A full-stack, privacy-centric AI companion prototype designed to analyze digital habits and improve digital wellbeing—without sending personal data to the cloud.

This project demonstrates a complete end-to-end architecture connecting a modern React frontend with a locally trained Python Machine Learning backend.

## 🚀 Features

*   **Modern Dashboard:** Dynamic insights including a daily wellbeing score, active screen time breakdowns, and weekly historical charts.
*   **Live ML Suggestions:** The "Suggestions" tab sends mock device usage data (App opens, notification count) to a live Python API which classifies behavior as *Productive* or *Distracting* using a trained Random Forest model.
*   **Privacy-First Design:** A dedicated transparency dashboard explicitly showing data sources and enforcing 100% on-device processing.

## 🏗️ Architecture Stack

*   **Frontend:** React, Vite, Vanilla CSS, Recharts (Charts), Lucide (Icons)
*   **Backend (API):** Python, Flask, Flask-CORS
*   **Machine Learning:** Scikit-Learn, Pandas, NumPy, Joblib

## 🧠 The Machine Learning Pipeline

This repository includes a fully functional machine learning pipeline (`/ml` folder):
1.  **Data Ingestion (`1_fetch_data.py`):** Automatically fetches a genuine, open-source smartphone screen time dataset from a public GitHub repository. 
2.  **Model Training (`2_train_model.py`):** Cleans the raw CSV data, computes distraction thresholds, split tests the data, and trains a Random Forest Classifier.
3.  **Inference Server (`3_api_server.py`):** Loads the trained `.joblib` model into memory and exposes a REST API (`/api/analyze`) for the frontend to query live predictions.

## 🛠️ How to Run Locally

Because this is a full-stack Proof of Concept, two separate development servers must be run concurrently.

### 1. Start the ML Backend (Python)
Navigate to the `ml` directory, install dependencies, and start the Flask inference server.
```bash
cd ml
# (Ensure pandas, scikit-learn, flask, joblib are installed via pip first)
python 3_api_server.py
```
*The API will start listening on `http://127.0.0.1:5000`*

### 2. Start the Frontend (Node)
In a separate terminal, navigate to the root directory, install NPM packages, and start the React app.
```bash
npm install
npm run dev
```
*Open `http://localhost:5173` in your browser (recommend using Mobile Emulation view).*

---

## 🔮 Future Roadmap & Production Scale

This repository serves as a foundational Proof of Concept. To convert this into a production-ready application, the following architectural steps are planned:

### 1. Native Mobile Conversion (React Native)
To access real, system-level screen time APIs (e.g., Android `UsageStatsManager` or iOS `FamilyControls`), this web frontend must be ported to a native framework like **React Native** or wrapped via **Capacitor**. Web browsers inherently cannot access this sensitive zero-party data.

### 2. Embedded On-Device ML (TensorFlow Lite)
The current architecture relies on a local `Flask` loopback server. In production, the Random Forest model will be converted to an **ONNX** or **TensorFlow.js** format. The model will be bundled directly into the mobile application package, querying CPU/NPU hardware instantly without any API network latency.

### 3. Online/Continual Learning (`partial_fit`)
The current generic model is **static**. Future iterations will implement **Online Learning** (via SGDClassifiers or shallow Neural Networks). 
By capturing daily user feedback ("Was this app actually distracting?"), the model will continuously execute `partial_fit(user_data)` directly on the phone. This transitions the generic ML base directly into a hyper-personalized, private habit algorithm.
