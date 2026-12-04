# 🎬 Discover

**Discover movies you'll love, based on the movies you already enjoy.**

Discover is a content-based movie recommendation system designed to help users find movies similar to their interests. It analyses movie information such as genres, keywords, plot descriptions, cast, and directors to identify and recommend similar titles.

The project combines machine learning with web development to create a movie discovery experience.

## ✨ Features

### Implemented
- Content-based movie recommendation.
- Movie similarity analysis using TF-IDF.
- Cosine similarity for calculating how closely movies relate.
- Movie title matching, including approximate spelling matches.
- Recommendations based on movie metadata.

### Planned
- Search and browse movies.
- View movie details, including descriptions, genres, and ratings.
- Display movie posters.
- Recommend five similar movies.
- Create a personal watchlist.
- Build a responsive frontend.

## 🛠️ Tech Stack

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

## 🧠 How It Works

Discover uses a content-based filtering approach.

Rather than relying on what other users watch, the system analyses the characteristics of movies to find titles with similar content.

The recommendation process follows these steps:

1. **Data Collection:** Movie metadata is collected from a movie dataset.
2. **Data Preprocessing:** Relevant information such as genres, keywords, cast, directors, and plot descriptions is extracted and cleaned.
3. **Feature Combination:** The extracted information is combined into a single text representation called tags.
4. **Text Vectorization:** TF-IDF converts the movie tags into numerical vectors.
5. **Similarity Calculation:** Cosine similarity measures how closely the movie vectors relate.
6. **Recommendation:** When a user selects a movie, the system identifies and returns the most similar movies.

## 📂 Project Structure

```text
discover/
│
├── backend/
│   ├── main.py
│   └── recommender.py
│
├── frontend/
│
├── data/
│
├── notebooks/
│   └── discover.ipynb
│
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Python 3.13
- Node.js (for the frontend)
- Git

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

```bash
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

### 4. Start the backend

```powershell
cd backend
uvicorn main:app --reload
```

The API will be available at:

```text
http://127.0.0.1:8000
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

## 📊 Dataset

The recommendation engine uses **The Movies Dataset** by Rounak Banik, available on Kaggle.

The dataset provides movie metadata, credits, and keywords used to build the recommendation system.

## 🚧 Development Status

Discover is currently under development.

- [x] Dataset collection
- [x] Data cleaning and preprocessing
- [x] Feature extraction
- [x] TF-IDF vectorization
- [x] Cosine similarity
- [x] Initial recommendation function
- [x] FastAPI application setup
- [ ] Integrate recommendation engine with FastAPI
- [ ] Build React frontend
- [ ] Connect frontend to backend
- [ ] Integrate movie posters and additional details
- [ ] Implement watchlist
- [ ] Testing and deployment

## 🎯 Project Goal

Build a functional movie recommendation platform that combines machine learning, backend development, and frontend engineering into one application.

---

**Built as Project 001 of my 100 Projects journey.**