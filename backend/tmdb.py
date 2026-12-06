import os 
import requests


from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent 
load_dotenv(BASE_DIR/ ".env")

TMDB_TOKEN = os.getenv("TMDB_ACCESS_TOKEN")

BASE_URL = "https://api.themoviedb.org/3"
IMAGE_URL = "https://image.tmdb.org/t/p/w500"

HEADERS = {
    "Authorization": f"Bearer {TMDB_TOKEN}",
    "accept": "application/json"
}

def get_movie_metadata(title):

    if not TMDB_TOKEN:
        return None

    try:
        response = requests.get(
            f"{BASE_URL}/search/movie",
            headers = HEADERS,
            params={
                "query":title,
                "include_adult": False
            },
            timeout=10
        )

        response.raise_for_status()

        results = response.json().get("results", [])

        print("tmdb results", len(results))

        if not results:
            return None 

        movie = results[0]

        return{
               "tmdb_id": movie["id"],
               "poster": (
                   f"{IMAGE_URL}{movie['poster_path']}"
                   if movie.get("poster_path")
                   else None
               ),

               "overview": movie.get("overview"),
               "release_date": movie.get("release_date"),
               "rating": movie.get("vote_average"),
               "genre_id": movie.get("genre_ids", [])
        }

    except requests.RequestException as error:
        print(f"TMDB error: {error}")
        return None