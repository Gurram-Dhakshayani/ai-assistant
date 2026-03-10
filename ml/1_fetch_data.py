import urllib.request
import pandas as pd

def download_dataset():
    # Trying a different public GitHub dataset for Screen Time
    url = "https://raw.githubusercontent.com/emadnahed/ScreenTimeAnalyzer/main/Screentime-App-Details.csv"
    
    file_path = "usage_data.csv"
    
    print(f"Downloading dataset from {url}...")
    
    try:
        # Provide a User-Agent to prevent 403s just in case
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response, open(file_path, 'wb') as out_file:
            data = response.read()
            out_file.write(data)
            
        print("Download complete!")
        
        # Load and verify it
        df = pd.read_csv(file_path)
        print("\nDataset Info:")
        print(f"Total rows: {len(df)}")
        print(f"Columns: {list(df.columns)}")
        print("\nFirst 3 rows:")
        print(df.head(3))
        
    except Exception as e:
        print(f"Failed to download or read dataset: {e}")

if __name__ == "__main__":
    download_dataset()
