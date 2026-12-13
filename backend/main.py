from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from controllers.search_controller import SearchController

# https://images-api.nasa.gov/search?q=Supernova

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_methods=["GET"],
    allow_headers=["*"],
)
search_controller = SearchController()


@app.get("/")
def welcome():
    return {"message": "Welcome to FastAPI"}


@app.get("/search")
async def search_nasa_images(q: str):
    """Search the NASA Image and Video Library API by query string."""
    return await search_controller.search_images(q)