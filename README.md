# WeatherApp – Weather Forecast Application

WeatherApp is a full-stack weather forecasting application that provides current weather information and a 3-day weather forecast for searched cities.

The application uses React for the frontend and Flask for the backend, which communicates with an external weather API to retrieve weather data.

## Features

- Search weather information by city.
- View current weather conditions.
- View a 3-day weather forecast.
- Display daily temperatures and weather conditions.
- View precipitation probability and other forecast details.
- Responsive user interface.


![alt text](frontend/screenshots/image.png)

![alt text](<frontend/screenshots/Screenshot 2026-12-08 122431.png>)

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Python
- Flask
- REST API

**Tools & Deployment**
- Docker
- Render
- Git
- GitHub

## Application Architecture

1. User searches for a city through the React frontend.
2. React sends an HTTP request to the Flask backend.
3. Flask communicates with the external weather API.
4. The backend processes the response and returns weather data in JSON format.
5. React displays the received weather information.

## Project Structure

```text
Weather-app/
├── backend/
│   ├── run.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── Dockerfile
│
└── README.md
```

## Running Locally

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/10harsha1010/Weather-app.git
cd Weather-app
```

### 2. Start the Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

**Windows:**
```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask application:

```bash
python run.py
```

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Docker

The frontend and backend are containerized using Docker.

Docker provides isolated environments for application components and their dependencies.

## Deployment

The application is deployed using Render, with Docker used for containerization.

## Future Improvements

- Add more detailed weather metrics.
- Improve error handling for invalid city searches.
- Introduce weather alerts and additional forecast visualizations.

## Author

Developed as a full-stack development project to explore React, Flask, REST API integration, Docker, and cloud deployment.

**GitHub:** https://github.com/10harsha1010/Weather-app
