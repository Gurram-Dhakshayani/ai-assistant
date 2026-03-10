import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.preprocessing import LabelEncoder
import joblib

def prepare_and_train():
    print("Loading dataset...")
    try:
        df = pd.read_csv("usage_data.csv")
    except FileNotFoundError:
        print("Error: usage_data.csv not found! Run 1_fetch_data.py first.")
        return

    print("Preprocessing data...")
    # Dataset Columns: ['Date', 'Usage', 'Notifications', 'Times opened', 'App']
    
    # We will simulate a 'Distraction' target classifier. 
    # High usage and high opens implies a distraction (1), otherwise productive/neutral (0).
    # Let's say Usage > median Usage is considered high usage for this generic prototype.
    median_usage = df['Usage'].median()
    df['Is_Distracting'] = (df['Usage'] > median_usage).astype(int)
    
    # Encode categorical 'App' feature
    le = LabelEncoder()
    df['App_Encoded'] = le.fit_transform(df['App'])
    
    # Save the label encoder classes so we know what apps are what
    joblib.dump(le, 'app_encoder.joblib')
    
    # Features (X) and Target (y)
    X = df[['Notifications', 'Times opened', 'App_Encoded']]
    y = df['Is_Distracting']

    # ---------------------------------------------------------
    # DATA SPLITTING (Answering the user's question)
    # This train_test_split function is from scikit-learn. It works 
    # perfectly here in a standard Python file, just like it does in Colab!
    # ---------------------------------------------------------
    print("Splitting data into Training (80%) and Testing (20%) sets...")
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    print(f"Training set shape: {X_train.shape}")
    print(f"Testing set shape: {X_test.shape}")

    print("\nTraining Random Forest model...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    print("\nEvaluating model on Test Set...")
    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)
    
    print(f"Accuracy: {accuracy * 100:.2f}%")
    print("\nClassification Report:")
    print(classification_report(y_test, predictions, zero_division=0))

    # Export the model
    model_filename = "wellbeing_model.joblib"
    print(f"Saving trained model to {model_filename}...")
    joblib.dump(model, model_filename)
    print("Done! The generic model is now trained and ready to be customized on-device.")

if __name__ == "__main__":
    prepare_and_train()
