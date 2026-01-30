import asyncio
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))

from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
import os
from dotenv import load_dotenv
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def create_admin_user():
    admin_email = "awsravi2020@gmail.com"
    admin_password = "admin123"
    
    existing = await db.users.find_one({"email": admin_email})
    if existing:
        print(f"Admin user {admin_email} already exists")
        return
    
    admin_user = {
        "id": str(uuid.uuid4()),
        "email": admin_email,
        "full_name": "Admin User",
        "hashed_password": pwd_context.hash(admin_password),
        "is_admin": True,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "total_rituals": 0,
        "active_journeys": 0
    }
    
    await db.users.insert_one(admin_user)
    print(f"\n{'='*50}")
    print(f"Admin user created successfully!")
    print(f"Email: {admin_email}")
    print(f"Password: {admin_password}")
    print(f"{'='*50}\n")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(create_admin_user())