from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np

app = Flask(__name__)
CORS(app) # Allow React frontend to access this server

print("Initializing AI Suggestions API...")

# Load the trained ML Model and Encoder
try:
    model = joblib.load('wellbeing_model.joblib')
    app_encoder = joblib.load('app_encoder.joblib')
    print("Model and Encoder loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

@app.route('/api/analyze', methods=['POST'])
def analyze_usage():
    if model is None:
        return jsonify({"error": "Model not loaded"}), 500
        
    try:
        data = request.json
        print(f"Received data from prototype: {data}")
        
        # In our generic model, the features were: ['Notifications', 'Times opened', 'App_Encoded']
        notifications = data.get('notifications', 0)
        times_opened = data.get('times_opened', 0)
        app_name = data.get('app_name', 'Unknown')
        
        # Encode the app name safely
        try:
            encoded_app = app_encoder.transform([app_name])[0]
        except ValueError:
            # If app wasn't in the training data, just use 0 as a fallback
            encoded_app = 0
            
        # Format for sklearn prediction
        features = np.array([[notifications, times_opened, encoded_app]])
        
        # 1 means Distracting, 0 means Productive/Neutral
        prediction = model.predict(features)[0]
        
        # Calculate a pseudo "confidence score" based on the probability
        probabilities = model.predict_proba(features)[0]
        confidence = float(max(probabilities) * 100)
        
        result = {
            "is_distracting": bool(prediction == 1),
            "confidence": round(confidence, 1),
            "app_analyzed": app_name
        }
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "running", "model_loaded": model is not None})

if __name__ == '__main__':
    print("\n--- AI Server is Running ---")
    print("Endpoint available at: http://127.0.0.1:5000/api/analyze")
    app.run(port=5000, debug=True, use_reloader=False)
