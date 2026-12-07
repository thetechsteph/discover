from fastapi import FastAPI, HTTPException
from recommender import recommend
from fastapi.middleware.cors import CORSMiddleware
from tmdb import  get_movie_metadata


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

    return {"recommendations": enriched_results}
