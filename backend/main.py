from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Boolean, DateTime, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel
from datetime import datetime
import os
from typing import Optional
import asyncpg
import asyncio

# Database setup
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://startup_user:startup_pass@database:5432/startup_db")
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# FastAPI app
app = FastAPI(
    title="Startup Stack API",
    description="FastAPI backend for startup stack with PostgreSQL and NextAuth integration",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS middleware for NextJS frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()

# Models
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    full_name = Column(String)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

# Pydantic schemas
class UserCreate(BaseModel):
    email: str
    full_name: str

class UserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class HealthResponse(BaseModel):
    status: str
    message: str
    database: dict
    timestamp: datetime

# Database dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Authentication dependency (simplified for NextAuth integration)
def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """
    Verify JWT token from NextAuth
    In production, this should verify the JWT signature with NextAuth secret
    """
    token = credentials.credentials
    # TODO: Implement proper JWT verification with NextAuth secret
    # For now, we'll accept any bearer token for development
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return {"sub": "user", "email": "user@example.com"}

# Routes
@app.get("/")
async def root():
    return {
        "message": "Startup Stack API",
        "framework": "FastAPI",
        "database": "PostgreSQL",
        "auth": "NextAuth integration ready",
        "docs": "/docs"
    }

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint with database connectivity test"""
    
    # Test database connection
    db_status = {"status": "disconnected", "details": "Unknown"}
    try:
        # Use async connection for better performance
        conn = await asyncpg.connect(DATABASE_URL)
        result = await conn.fetchrow("SELECT version()")
        await conn.close()
        
        db_status = {
            "status": "connected",
            "version": result[0] if result else "Unknown",
            "details": "PostgreSQL connection successful"
        }
    except Exception as e:
        db_status = {
            "status": "error",
            "details": f"Database connection failed: {str(e)}"
        }
    
    overall_status = "healthy" if db_status["status"] == "connected" else "unhealthy"
    
    return HealthResponse(
        status=overall_status,
        message=f"Startup Stack API is {overall_status}",
        database=db_status,
        timestamp=datetime.utcnow()
    )

@app.get("/api/users/me")
async def get_current_user(current_user: dict = Depends(verify_token)):
    """Get current authenticated user"""
    return {
        "user": current_user,
        "message": "Authentication successful"
    }

@app.post("/api/users", response_model=UserResponse)
async def create_user(user: UserCreate, db: Session = Depends(get_db)):
    """Create a new user"""
    db_user = User(email=user.email, full_name=user.full_name)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.get("/api/users", response_model=list[UserResponse])
async def get_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all users (paginated)"""
    users = db.query(User).offset(skip).limit(limit).all()
    return users

@app.get("/api/protected")
async def protected_route(current_user: dict = Depends(verify_token)):
    """Example protected route requiring authentication"""
    return {
        "message": "This is a protected route",
        "user": current_user,
        "data": {
            "startup_features": [
                "User authentication with NextAuth",
                "PostgreSQL database integration", 
                "FastAPI async endpoints",
                "Automatic API documentation",
                "CORS support for NextJS frontend"
            ]
        }
    }

# Create tables on startup
@app.on_event("startup")
async def startup_event():
    """Create database tables if they don't exist"""
    try:
        Base.metadata.create_all(bind=engine)
        print("✅ Database tables created successfully")
    except Exception as e:
        print(f"❌ Database table creation failed: {e}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True) 