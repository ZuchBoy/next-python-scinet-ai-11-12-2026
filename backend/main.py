from fastapi import FastAPI

# https://images-api.nasa.gov/search?q=Supernova

app = FastAPI()

@app.get("/")
def welcome():
    return {"message":"Welcome to FastAPI"}