from fastapi import FastAPI, APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
from passlib.context import CryptContext
from jose import JWTError, jwt
from openai import AsyncOpenAI

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
mongo_client = AsyncIOMotorClient(mongo_url)
db = mongo_client[os.environ['DB_NAME']]

JWT_SECRET = os.environ.get('JWT_SECRET', 'your-secret-key')
JWT_ALGORITHM = os.environ.get('JWT_ALGORITHM', 'HS256')
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.environ.get('ACCESS_TOKEN_EXPIRE_MINUTES', 43200))

OPENAI_API_KEY = os.environ.get('OPENAI_API_KEY', 'sk-emergent-8DeE52f3d33C35f12E')

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

app = FastAPI(title="RitualOS API")
api_router = APIRouter(prefix="/api")

# Initialize OpenAI Client with Emergent LLM Key
openai_client = AsyncOpenAI(api_key=OPENAI_API_KEY)

# Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    full_name: str
    hashed_password: str
    is_admin: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    total_rituals: int = 0
    active_journeys: int = 0

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: Dict[str, Any]

class Ritual(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    title: str
    intention: str
    duration_minutes: int
    steps: List[str]
    when_to_use: str
    category: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    completed_count: int = 0
    is_favorite: bool = False

class RitualCreate(BaseModel):
    title: str
    intention: str
    duration_minutes: int
    steps: List[str]
    when_to_use: str
    category: str

class EmotionalState(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    primary_emotion: str
    intensity: int
    context: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    flow_type: Optional[str] = None

class Journey(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    title: str
    goal: str
    duration_days: int
    current_day: int = 0
    daily_rituals: List[str] = []
    started_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    is_active: bool = True

class JourneyCreate(BaseModel):
    goal: str
    duration_days: int

class CheckIn(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    ritual_id: str
    feeling: str
    feedback: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CheckInCreate(BaseModel):
    ritual_id: str
    feeling: str
    feedback: str

class Pattern(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    patterns: List[str]
    emotions_frequency: Dict[str, int]
    last_updated: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Helper functions
def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Dict:
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        
        user = await db.users.find_one({"id": user_id}, {"_id": 0})
        if user is None:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_admin_user(user: Dict = Depends(get_current_user)) -> Dict:
    if not user.get("is_admin", False):
        raise HTTPException(status_code=403, detail="Admin access required")
    return user

# AI Agent functions
async def generate_ritual_with_ai(prompt: str, context: Dict = None) -> str:
    """Generate ritual with AI (mock version - user needs to provide OpenAI API key)"""
    try:
        # Check if user has provided their own OpenAI API key
        user_api_key = os.environ.get('USER_OPENAI_API_KEY')
        
        if user_api_key and user_api_key != 'your-openai-api-key-here':
            # Use real OpenAI API
            client = AsyncOpenAI(api_key=user_api_key)
            messages = [
                {"role": "system", "content": """You are a multi-agent ritual architect for RitualOS. Your role is to design meaningful personal rituals that create transformation. 
                
You operate with these principles:
- Identity shifts, not just tasks
- Emotional resonance, not just productivity  
- Rituals, not routines
- Micro-transformation, not information overload

When designing rituals:
- Keep them 1-10 minutes
- Make them emotionally meaningful
- Use simple, modern language
- Be grounded and practical
- Avoid spiritual bypassing

Ritual structure:
- Name (cool and personal)
- Intention
- Duration
- When to use
- Steps (2-7 concrete steps)"""},
                {"role": "user", "content": prompt}
            ]
            
            if context:
                messages[1]["content"] += f"\n\nContext: {context}"
            
            response = await client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                max_tokens=1000,
                temperature=0.8
            )
            
            return response.choices[0].message.content
        else:
            # Mock response for demo purposes
            if "anxiety" in prompt.lower() or "anxious" in prompt.lower():
                return """Name: Anxiety Reset Breath
Intention: To calm your nervous system and ground yourself in the present moment
Duration: 3 minutes
When to use: When feeling anxious, overwhelmed, or your thoughts are racing

Steps:
1. Find a comfortable seated position and close your eyes
2. Place one hand on your chest and one on your belly
3. Breathe in slowly through your nose for 4 counts, feeling your belly expand
4. Hold your breath gently for 4 counts
5. Exhale slowly through your mouth for 6 counts, releasing all tension
6. Repeat this cycle 5-10 times, focusing only on your breath"""
            
            elif "stress" in prompt.lower():
                return """Name: Stress Release Flow
Intention: To release physical and mental tension stored in your body
Duration: 5 minutes
When to use: After a stressful day or when you feel tension building up

Steps:
1. Stand with feet hip-width apart and take three deep breaths
2. Roll your shoulders back 5 times, then forward 5 times
3. Gently roll your head in a circle, both directions
4. Shake out your arms and legs for 30 seconds
5. Place both hands over your heart and say: \"I release what I cannot control\"
6. Take three final deep breaths, imagining stress leaving your body with each exhale"""
            
            elif "journey" in prompt.lower() or "day" in prompt.lower():
                duration_match = [w for w in prompt.split() if w.isdigit()]
                days = duration_match[0] if duration_match else "7"
                
                return f"""Title: {days}-Day Transformation Journey
Daily Themes:
Day 1: Setting Intentions
Day 2: Body Awareness
Day 3: Emotional Release
Day 4: Self-Compassion
Day 5: Gratitude Practice
Day 6: Integration
Day 7: New Beginnings"""
            
            else:
                return """Name: Grounding Ritual
Intention: To reconnect with yourself and the present moment
Duration: 5 minutes
When to use: Whenever you feel disconnected or need to reset

Steps:
1. Sit or stand comfortably and take three deep breaths
2. Notice 5 things you can see around you
3. Notice 4 things you can touch or feel
4. Notice 3 things you can hear
5. Notice 2 things you can smell
6. Notice 1 thing you can taste
7. Take one final deep breath and smile"""
            
    except Exception as e:
        logging.error(f"AI generation error: {e}")
        raise HTTPException(status_code=500, detail="AI service unavailable")

# Auth endpoints
@api_router.post("/auth/signup", response_model=Token)
async def signup(user_data: UserCreate):
    existing = await db.users.find_one({"email": user_data.email}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user = User(
        email=user_data.email,
        full_name=user_data.full_name,
        hashed_password=hash_password(user_data.password)
    )
    
    doc = user.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.users.insert_one(doc)
    
    token = create_access_token({"sub": user.id})
    user_dict = user.model_dump()
    user_dict.pop('hashed_password')
    
    return Token(access_token=token, token_type="bearer", user=user_dict)

@api_router.post("/auth/login", response_model=Token)
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user or not verify_password(credentials.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token({"sub": user["id"]})
    user_dict = {k: v for k, v in user.items() if k != 'hashed_password'}
    
    return Token(access_token=token, token_type="bearer", user=user_dict)

@api_router.get("/auth/me")
async def get_me(user: Dict = Depends(get_current_user)):
    user_data = {k: v for k, v in user.items() if k != 'hashed_password'}
    return user_data

# Admin endpoints
@api_router.get("/admin/users", response_model=List[Dict])
async def get_all_users(admin: Dict = Depends(get_admin_user)):
    users = await db.users.find({}, {"_id": 0, "hashed_password": 0}).to_list(1000)
    return users

@api_router.get("/admin/analytics")
async def get_analytics(admin: Dict = Depends(get_admin_user)):
    total_users = await db.users.count_documents({})
    total_rituals = await db.rituals.count_documents({})
    total_journeys = await db.journeys.count_documents({})
    active_journeys = await db.journeys.count_documents({"is_active": True})
    
    recent_users = await db.users.find({}, {"_id": 0, "hashed_password": 0}).sort("created_at", -1).limit(5).to_list(5)
    
    return {
        "total_users": total_users,
        "total_rituals": total_rituals,
        "total_journeys": total_journeys,
        "active_journeys": active_journeys,
        "recent_users": recent_users
    }

@api_router.delete("/admin/users/{user_id}")
async def delete_user(user_id: str, admin: Dict = Depends(get_admin_user)):
    result = await db.users.delete_one({"id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    
    await db.rituals.delete_many({"user_id": user_id})
    await db.journeys.delete_many({"user_id": user_id})
    await db.emotional_states.delete_many({"user_id": user_id})
    await db.checkins.delete_many({"user_id": user_id})
    
    return {"message": "User deleted successfully"}

# AI Chat endpoint
@api_router.post("/chat")
async def chat(request: ChatRequest, user: Dict = Depends(get_current_user)):
    """AI Chat endpoint - mock responses (user needs to provide OpenAI API key for real AI)"""
    try:
        user_api_key = os.environ.get('USER_OPENAI_API_KEY')
        
        if user_api_key and user_api_key != 'your-openai-api-key-here':
            # Use real OpenAI API
            client = AsyncOpenAI(api_key=user_api_key)
            system_prompt = """You are the AI Ritual Architect for RitualOS. You design personalized rituals based on user emotional states.
            
Your capabilities:
1. Pattern Detection: Infer emotional patterns from user inputs
2. Ritual Design: Create short, meaningful rituals (1-10 min)
3. Ritual Execution: Guide users step-by-step
4. Ritual Adaptation: Learn from feedback
5. Journey Design: Create multi-day transformation journeys

Always:
- Use calm, modern, non-preachy language
- Ask 1-2 meaningful questions at a time
- Move toward action (ritual) rather than analysis
- Respect boundaries and emotional safety

Never:
- Give medical advice
- Shame users for not completing rituals
- Use spiritual superiority"""
            
            messages = [{"role": "system", "content": system_prompt}]
            messages.extend([{"role": msg.role, "content": msg.content} for msg in request.messages])
            
            response = await client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                max_tokens=800,
                temperature=0.8
            )
            
            return {"message": response.choices[0].message.content}
        else:
            # Mock response - provides actual rituals
            last_message = request.messages[-1].content.lower()
            
            # Check if it's a follow-up or initial message
            message_count = len(request.messages)
            
            if "anxious" in last_message or "anxiety" in last_message:
                response_text = """I hear you. Let me design a ritual for you right now.

**Anxiety Reset Ritual**

*Intention:* To calm your nervous system and ground yourself in the present moment  
*Duration:* 3-5 minutes  
*When to use:* Whenever anxiety shows up

**Here's what to do:**

1. **Ground Your Body** (30 seconds)
   - Sit or stand comfortably
   - Press your feet firmly into the ground
   - Feel the surface beneath you

2. **The 4-4-6 Breath** (2 minutes)
   - Breathe in through your nose for 4 counts
   - Hold gently for 4 counts  
   - Exhale through your mouth for 6 counts
   - Repeat 5-10 times

3. **Body Scan** (1 minute)
   - Notice where you feel the anxiety (chest, stomach, throat)
   - Don't try to change it, just acknowledge it
   - Say quietly: "This feeling is here, and that's okay"

4. **Anchor Statement** (30 seconds)
   - Place your hand over your heart
   - Say: "I am safe right now. This moment is okay."

Try this and let me know how you feel after. If you need something different, I can adjust it."""
            
            elif "stressed" in last_message or "stress" in last_message:
                response_text = """Let me give you a ritual to release that stress right now.

**Stress Release Flow**

*Intention:* To release physical and mental tension  
*Duration:* 5 minutes  
*When to use:* After a stressful event or when tension builds

**Steps:**

1. **Physical Release** (2 minutes)
   - Stand up and shake your arms for 30 seconds
   - Roll your shoulders back 10 times
   - Gently roll your neck in circles
   - Take a big stretch reaching for the ceiling

2. **Breath Release** (2 minutes)
   - Take a huge breath in
   - Hold it for 3 seconds
   - Let it out with a loud sigh or "ahhhh"
   - Repeat 5 times (yes, be loud!)

3. **Mental Release** (1 minute)
   - Name 3 things stressing you out
   - After each one, say: "I release what I cannot control"
   - Take a final deep breath

This works best when you actually move your body and make noise. It's about physical release, not just thinking about it.

How are you feeling? Want to try this?"""
            
            elif "sad" in last_message or "sadness" in last_message or "down" in last_message:
                response_text = """I'm here with you. Sadness needs space, not fixing. Here's a gentle ritual:

**Soft Landing Ritual**

*Intention:* To honor your sadness and soften around it  
*Duration:* 5 minutes  

**Steps:**

1. **Create Space** (1 minute)
   - Find a comfortable spot to sit or lie down
   - Put your phone away
   - Take 3 slow, gentle breaths

2. **Feel It** (2 minutes)
   - Place both hands on your heart
   - Let yourself feel the sadness without trying to fix it
   - If tears come, let them
   - Breathe softly

3. **Gentle Words** (1 minute)
   - Whisper to yourself: "It's okay to feel this"
   - "I'm allowed to be sad"
   - "This won't last forever"

4. **One Small Thing** (1 minute)
   - Think of one tiny thing that brought you comfort today
   - It can be as small as a warm drink or a soft blanket
   - Hold that thought for a moment

Sadness is part of being human. You're not broken for feeling this way.

What do you need right now?"""
            
            elif "overwhelm" in last_message or "too much" in last_message:
                response_text = """When everything feels like too much, we need to get simple and small. Here you go:

**The 1-Minute Reset**

*Intention:* To cut through overwhelm and return to now  
*Duration:* 1-2 minutes (because that's all you can handle right now)

**Do this:**

1. **Stop Everything** (10 seconds)
   - Literally pause what you're doing
   - Close your eyes if you can

2. **The 5-4-3-2-1** (60 seconds)
   - Name 5 things you can SEE
   - Name 4 things you can TOUCH
   - Name 3 things you can HEAR
   - Name 2 things you can SMELL
   - Name 1 thing you can TASTE

3. **One Thing Only** (30 seconds)
   - Ask yourself: "What's the ONLY thing I need to do in the next hour?"
   - Write it down
   - Everything else can wait

Overwhelm is your system saying "this is too much at once." So we make it smaller.

What's one thing you can do right now?"""
            
            elif "journey" in last_message or "days" in last_message:
                response_text = """Let's design your transformation journey. Use the Journeys page to create one!

Or tell me:
- What do you want to transform? (anxiety, confidence, self-worth, focus, etc.)
- How long? (7, 14, 21, or 30 days)

I'll create a daily ritual plan for you."""
            
            elif any(word in last_message for word in ["thank", "thanks", "helped", "better"]):
                response_text = """I'm glad this helped. That's what rituals are for - small, doable actions that actually shift how you feel.

Remember:
- You can come back here anytime
- Save rituals you like to your library
- It's okay if you skip days - just come back

What else do you need right now?"""
            
            else:
                response_text = """Hey there. I'm your AI Ritual Architect.

I don't do generic advice. I design specific rituals for what you're feeling RIGHT NOW.

Tell me: What's going on? What are you feeling?

(You can say things like: "I'm anxious about work", "I feel stressed", "I'm sad", "Everything feels overwhelming", or anything else real)"""
            
            return {"message": response_text}
            
    except Exception as e:
        logging.error(f"Chat error: {e}")
        raise HTTPException(status_code=500, detail="Chat service unavailable")

# Ritual endpoints
@api_router.post("/rituals/generate")
async def generate_ritual(emotional_state: EmotionalState, user: Dict = Depends(get_current_user)):
    emotional_state.user_id = user["id"]
    
    doc = emotional_state.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.emotional_states.insert_one(doc)
    
    prompt = f"""Design a personalized ritual for someone experiencing:
    
Primary Emotion: {emotional_state.primary_emotion} (intensity: {emotional_state.intensity}/10)
Context: {emotional_state.context}

Provide the ritual in this format:
Name: [cool ritual name]
Intention: [clear intention]
Duration: [X] minutes
When to use: [specific context]
Steps:
1. [step 1]
2. [step 2]
..."""
    
    ai_response = await generate_ritual_with_ai(prompt)
    
    lines = ai_response.split('\n')
    ritual_data = {
        'title': '',
        'intention': '',
        'duration_minutes': 5,
        'when_to_use': '',
        'steps': [],
        'category': emotional_state.primary_emotion
    }
    
    current_section = None
    for line in lines:
        line = line.strip()
        if line.startswith('Name:'):
            ritual_data['title'] = line.replace('Name:', '').strip()
        elif line.startswith('Intention:'):
            ritual_data['intention'] = line.replace('Intention:', '').strip()
        elif line.startswith('Duration:'):
            try:
                ritual_data['duration_minutes'] = int(''.join(filter(str.isdigit, line)))
            except:
                pass
        elif line.startswith('When to use:'):
            ritual_data['when_to_use'] = line.replace('When to use:', '').strip()
        elif line.startswith('Steps:'):
            current_section = 'steps'
        elif current_section == 'steps' and line and (line[0].isdigit() or line.startswith('-')):
            step = line.lstrip('0123456789.-) ').strip()
            if step:
                ritual_data['steps'].append(step)
    
    if not ritual_data['title']:
        ritual_data['title'] = f"{emotional_state.primary_emotion.title()} Relief Ritual"
    if not ritual_data['intention']:
        ritual_data['intention'] = f"To help process {emotional_state.primary_emotion}"
    if not ritual_data['when_to_use']:
        ritual_data['when_to_use'] = f"When feeling {emotional_state.primary_emotion}"
    
    ritual = Ritual(user_id=user["id"], **ritual_data)
    ritual_doc = ritual.model_dump()
    ritual_doc['created_at'] = ritual_doc['created_at'].isoformat()
    await db.rituals.insert_one(ritual_doc)
    
    return ritual.model_dump()

@api_router.get("/rituals")
async def get_rituals(user: Dict = Depends(get_current_user)):
    rituals = await db.rituals.find({"user_id": user["id"]}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return rituals

@api_router.post("/rituals/{ritual_id}/complete")
async def complete_ritual(ritual_id: str, user: Dict = Depends(get_current_user)):
    result = await db.rituals.update_one(
        {"id": ritual_id, "user_id": user["id"]},
        {"$inc": {"completed_count": 1}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Ritual not found")
    return {"message": "Ritual completed"}

@api_router.post("/rituals/{ritual_id}/favorite")
async def toggle_favorite(ritual_id: str, user: Dict = Depends(get_current_user)):
    ritual = await db.rituals.find_one({"id": ritual_id, "user_id": user["id"]}, {"_id": 0})
    if not ritual:
        raise HTTPException(status_code=404, detail="Ritual not found")
    
    await db.rituals.update_one(
        {"id": ritual_id},
        {"$set": {"is_favorite": not ritual.get("is_favorite", False)}}
    )
    return {"message": "Favorite toggled"}

# Journey endpoints
@api_router.post("/journeys/create")
async def create_journey(journey_data: JourneyCreate, user: Dict = Depends(get_current_user)):
    prompt = f"""Design a {journey_data.duration_days}-day transformation journey for someone who wants to work on: {journey_data.goal}
    
Provide:
1. A compelling journey title
2. Brief daily ritual themes (just the theme name for each day)

Format:
Title: [journey title]
Daily Themes:
Day 1: [theme]
Day 2: [theme]
..."""
    
    ai_response = await generate_ritual_with_ai(prompt)
    
    lines = ai_response.split('\n')
    title = f"{journey_data.goal.title()} Journey"
    daily_rituals = []
    
    for line in lines:
        if line.startswith('Title:'):
            title = line.replace('Title:', '').strip()
        elif 'Day' in line and ':' in line:
            theme = line.split(':', 1)[1].strip()
            if theme:
                daily_rituals.append(theme)
    
    if not daily_rituals:
        daily_rituals = [f"Day {i+1} Practice" for i in range(journey_data.duration_days)]
    
    journey = Journey(
        user_id=user["id"],
        title=title,
        goal=journey_data.goal,
        duration_days=journey_data.duration_days,
        daily_rituals=daily_rituals
    )
    
    doc = journey.model_dump()
    doc['started_at'] = doc['started_at'].isoformat()
    await db.journeys.insert_one(doc)
    
    await db.users.update_one(
        {"id": user["id"]},
        {"$inc": {"active_journeys": 1}}
    )
    
    return journey.model_dump()

@api_router.get("/journeys")
async def get_journeys(user: Dict = Depends(get_current_user)):
    journeys = await db.journeys.find({"user_id": user["id"]}, {"_id": 0}).sort("started_at", -1).to_list(100)
    return journeys

@api_router.post("/journeys/{journey_id}/progress")
async def update_journey_progress(journey_id: str, user: Dict = Depends(get_current_user)):
    journey = await db.journeys.find_one({"id": journey_id, "user_id": user["id"]}, {"_id": 0})
    if not journey:
        raise HTTPException(status_code=404, detail="Journey not found")
    
    new_day = journey["current_day"] + 1
    is_complete = new_day >= journey["duration_days"]
    
    await db.journeys.update_one(
        {"id": journey_id},
        {"$set": {"current_day": new_day, "is_active": not is_complete}}
    )
    
    return {"message": "Progress updated", "current_day": new_day, "is_complete": is_complete}

# Check-in endpoints
@api_router.post("/checkins")
async def create_checkin(checkin_data: CheckInCreate, user: Dict = Depends(get_current_user)):
    checkin = CheckIn(user_id=user["id"], **checkin_data.model_dump())
    doc = checkin.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.checkins.insert_one(doc)
    return checkin.model_dump()

@api_router.get("/checkins")
async def get_checkins(user: Dict = Depends(get_current_user)):
    checkins = await db.checkins.find({"user_id": user["id"]}, {"_id": 0}).sort("timestamp", -1).limit(20).to_list(20)
    return checkins

# Pattern detection
@api_router.get("/patterns")
async def get_patterns(user: Dict = Depends(get_current_user)):
    emotional_states = await db.emotional_states.find({"user_id": user["id"]}, {"_id": 0}).sort("timestamp", -1).limit(30).to_list(30)
    
    if not emotional_states:
        return {"patterns": [], "emotions_frequency": {}}
    
    emotions_freq = {}
    for state in emotional_states:
        emotion = state["primary_emotion"]
        emotions_freq[emotion] = emotions_freq.get(emotion, 0) + 1
    
    prompt = f"""Analyze these emotional patterns and provide insights:

Emotions recorded: {emotions_freq}

Provide 3-5 key patterns you notice (each as a single sentence)."""
    
    ai_response = await generate_ritual_with_ai(prompt)
    patterns = [line.strip().lstrip('-• ') for line in ai_response.split('\n') if line.strip()]
    
    return {
        "patterns": patterns[:5],
        "emotions_frequency": emotions_freq
    }

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    mongo_client.close()