from flask import Flask, request, jsonify
import requests
from flask_cors import CORS

app=Flask(__name__)

CORS(app, origins=[
    "http://localhost:5173",
    "http://localhost:8080",
    "https://weather-app-1-wyw6.onrender.com"
])

@app.route("/weather")
def get_info():

    city = request.args.get("city")
    geo_url="https://geocoding-api.open-meteo.com/v1/search"

    geo_params={
        "name": city,
        "count":1,
        "language":"en"
    }

    loc_data = requests.get(geo_url, params=geo_params)
    print("GEOCODING:", loc_data.status_code, loc_data.text)
    location = loc_data.json()

    longitude = location['results'][0]['longitude']
    latitude = location['results'][0]['latitude']

    url = "https://api.open-meteo.com/v1/forecast"

    params = {
    "latitude": latitude,
    "longitude": longitude,
    "daily": "temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,weather_code",
    "current": "temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature",
    "timezone": "auto",
    "forecast_days": 7
    }

    weather = requests.get(url,params=params)
    print("FORECAST:", weather.status_code, weather.text)
    return jsonify(weather.json())    

if __name__=="__main__":
    app.run(debug=True)