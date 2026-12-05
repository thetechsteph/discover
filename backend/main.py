from fastapi import FastAPI, HTTPException
from recommender import recommend
from fastapi.middleware.cors import CORSMiddleware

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
    return {"recommendations": results}
