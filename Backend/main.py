from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import tsp, knapsack, graph_matching, comparison
import uvicorn
import config

app = FastAPI(
    title=config.API_TITLE,
    description=config.API_DESCRIPTION,
    version=config.API_VERSION,
    contact=config.API_CONTACT
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=config.CORS_ORIGINS,
    allow_credentials=config.CORS_ALLOW_CREDENTIALS,
    allow_methods=config.CORS_ALLOW_METHODS,
    allow_headers=config.CORS_ALLOW_HEADERS,
)

# Include routers
app.include_router(tsp.router, prefix="/api/tsp", tags=["TSP"])
app.include_router(knapsack.router, prefix="/api/knapsack", tags=["Knapsack"])
app.include_router(graph_matching.router, prefix="/api/graph-matching", tags=["Graph Matching"])
app.include_router(comparison.router, prefix="/api/comparison", tags=["Comparison"])

@app.get("/")
async def root():
    return {
        "message": "Combinatorial Optimization API",
        "version": "1.0.0",
        "endpoints": {
            "tsp": "/api/tsp",
            "knapsack": "/api/knapsack",
            "graph_matching": "/api/graph-matching",
            "comparison": "/api/comparison"
        }
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run("main:app", host=config.HOST, port=config.PORT, reload=config.RELOAD)

