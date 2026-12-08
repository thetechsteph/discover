# Discover

**Discover movies you'll love, based on the movies you already enjoy.**

Discover is a content-based movie recommendation system that helps users find films similar to their interests. It analyses movie information such as genres, keywords, plot descriptions, cast, and directors to identify and recommend related titles.

The project combines machine learning, API integration, and web development to create an interactive movie discovery experience.

Live: https://discover001.netlify.app
## Features

- **Content-based recommendations:** Find movies based on their content and characteristics.
- **Movie similarity analysis:** Uses TF-IDF and cosine similarity to identify related films.
- **Approximate title matching:** Handles minor spelling differences when searching for movies.
- **Movie exploration:** Browse popular movies using TMDB's discovery API.
- **Movie details:** Display posters, descriptions, genres, release dates, and ratings.
- **Personal watchlist:** Save movies for later.
- **Responsive interface:** Explore and discover movies through a React frontend.

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Core programming language |
| Pandas | Data manipulation and preprocessing |
| NumPy | Numerical operations |
| Scikit-learn | Machine learning and similarity calculations |
| TF-IDF | Text feature extraction |
| Cosine Similarity | Movie similarity measurement |
| Jupyter Notebook | Data exploration and experimentation |
| FastAPI | Backend API |
| React | Frontend development |
| TypeScript | Frontend programming language |
| Tailwind CSS | Interface styling |
| TMDB API | Movie metadata, posters, and discovery |

## How It Works

Discover uses a content-based filtering approach.

Instead of relying on other users' viewing histories, the recommendation engine analyses movie characteristics to identify films with similar content.

The recommendation process follows these steps:

1. **Data Collection:** Movie metadata is collected from The Movies Dataset.
2. **Data Preprocessing:** Relevant information, including genres, keywords, cast, directors, and plot descriptions, is extracted and cleaned.
3. **Feature Combination:** The extracted information is combined into a single text representation called tags.
4. **Text Vectorization:** TF-IDF converts the movie tags into numerical vectors.
5. **Similarity Calculation:** Cosine similarity measures how closely movie vectors relate.
6. **Recommendation:** When a user searches for a movie, the system identifies and returns five similar movies.
7. **Metadata Enrichment:** TMDB API provides additional movie information, including posters, ratings, genres, and descriptions.

## Project Structure

```text
discover/
│
├── backend/
│   ├── main.py
│   ├── recommender.py
│   └── tmdb.py
│
├── frontend/
│   ├── public/
│   └── src/
│
├── data/
│   ├── movies_metadata.csv
│   ├── credits.csv
│   ├── keywords.csv
│   ├── processed_movies.csv
│   ├── tfidf_vectorizer.pkl
│   └── movie_vectors.pkl
│
├── notebooks/
│   └── discover.ipynb
│
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.13
- Node.js and npm
- Git
- A TMDB API access token

### 1. Clone the repository

```bash
git clone https://github.com/thetechsteph/discover.git
cd discover
```

### 2. Create a virtual environment

```bash
py -3.13 -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

### 3. Install Python dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
TMDB_ACCESS_TOKEN=your_tmdb_access_token
```

Keep your actual API token private. Do not commit your `.env` file to GitHub.

### 5. Start the backend

From the project root:

```powershell
cd backend
uvicorn main:app --reload
```

The API will be available at:

```text
https://discover-api-cx3o.onrender.com
```

Interactive API documentation:

```text
https://discover-api-cx3o.onrender.com/docs
```

### 6. Start the frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Dataset

The recommendation engine uses **The Movies Dataset** by Rounak Banik, available on Kaggle.

The dataset contains movie metadata, credits, and keywords used to build the recommendation engine.

## Development Status

- [x] Dataset collection
- [x] Data cleaning and preprocessing
- [x] Feature extraction
- [x] TF-IDF vectorization
- [x] Cosine similarity
- [x] Initial recommendation function
- [x] Approximate movie title matching
- [x] FastAPI application setup
- [x] Integration of recommendation engine with FastAPI
- [x] React frontend development
- [x] Frontend and backend integration
- [x] TMDB API integration
- [x] Movie posters and metadata
- [x] Movie exploration
- [x] Watchlist functionality
- [x] Final testing and deployment

## Project Goal

Build a functional movie recommendation platform that brings together machine learning, API development, and frontend engineering.

---

**Built as Project 001 of my 100 Projects journey.**

### Credits and Attribution

Movie metadata and images are provided through the TMDB API.

This product uses the TMDB API but is not endorsed or certified by TMDB.

The Movies Dataset is provided by Rounak Banik on Kaggle. Please refer to the dataset's licence and terms for attribution and usage requirements.
