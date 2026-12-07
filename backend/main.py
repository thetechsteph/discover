from fastapi import FastAPI, HTTPException
from recommender import recommend
from fastapi.middleware.cors import CORSMiddleware
from tmdb import get_movie_metadata, get_popular_movies


app = FastAPI(telemetry={"logs": False})

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods = ["*"],
    allow_headers= ["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to Discover API"
        }

@app.get("/recommend/{movie_title}")
def get_recommendations(movie_title: str):
    results = recommend(movie_title)

    if not results:
        raise HTTPException(
            status_code = 404,
            detail="Movie Not Found"
        )

    enriched_results= []
    
    source_metadata = get_movie_metadata(movie_title)

    for movie in results:
        metadata = get_movie_metadata(movie["title"])

        enriched_movie ={ 
            **movie,
            "tmdbId": metadata.get("tmdb_id") if metadata else None,
            "posterUrl": metadata.get("poster") if metadata else None,
            "overview": metadata.get("overview") if metadata else None,
            "releaseDate": metadata.get("release_date") if metadata else None,
            "rating": metadata.get("rating") if metadata else None,
            "genres": metadata.get("genres", []) if metadata else []
        }

        enriched_results.append(enriched_movie)

        source_movie = {
           "id": (source_metadata or {}).get("tmdb_id", -1),
           "title": movie_title,
           "tags": "",
           "tmdbId": (source_metadata or {}).get("tmdb_id"),
           "posterUrl": (source_metadata or {}).get("poster"),
           "overview": (source_metadata or {}).get("overview"),
           "releaseDate": (source_metadata or {}).get("release_date"),
           "rating": (source_metadata or {}).get("rating"),
           "genres": (source_metadata or {}).get("genres", [])
        }

    return {
    "sourceMovie": source_movie,
    "recommendations": enriched_results
}

@app.get("/explore")
def explore_movies(page: int = 1):
    movies = get_popular_movies(page)

    if not movies:
        raise HTTPException(
            status_code=503,
            detail="Unable to fetch movies from TMDB"
        )

    return {"movies": movies}