import pandas as pd
import joblib
from pathlib import Path
from sklearn.metrics.pairwise import cosine_similarity
import difflib

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"

movies = pd.read_csv(DATA_DIR / "processed_movies.csv")
tfidf = joblib.load(DATA_DIR / "tfidf_vectorizer.pkl")
vectors = joblib.load(DATA_DIR / "movie_vectors.pkl")

def recommend(movie_title):
    match = difflib.get_close_matches(
        movie_title,
        movies['title'].tolist(),
        n=1,
        cutoff =0.6
    )

    if not match:
        return[]
    index = movies[movies['title'] == match[0]].index[0]

    distances = cosine_similarity(
        vectors[index],
        vectors
    ).flatten()

    movies_list = sorted(
        enumerate(distances),
        key = lambda x: x[1], 
        reverse=True   
    )

    recommendations = []

    for movie in movies_list[1:6]:
        movie_index = movie[0]
        recommendations.append(movies.iloc[movie_index].to_dict())
    return recommendations

