from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, EmailStr
from typing import Optional
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Form status storage (in-memory for admin control)
form_status = {
    "registration_open": True,
    "secretariat_open": True
}

# Models
class ContactForm(BaseModel):
    name: str
    email: EmailStr
    phone: str
    query: str

class RegistrationForm(BaseModel):
    email: EmailStr
    whatsapp: str
    committee1: str
    portfolio1_1: str
    portfolio1_2: str
    committee2: str
    portfolio2_1: str
    portfolio2_2: str
    payment_screenshot: Optional[str] = None

class SecretariatForm(BaseModel):
    name: str
    email: EmailStr
    phone: str
    college: str
    year: str
    experience: str
    why_join: str

class FormStatusUpdate(BaseModel):
    registration_open: Optional[bool] = None
    secretariat_open: Optional[bool] = None

# Email sending function
def send_email(subject: str, body: str):
    try:
        msg = MIMEMultipart()
        msg['From'] = "noreply@antralmun.com"
        msg['To'] = "yadavamanjeet317@gmail.com"
        msg['Subject'] = subject
        msg.attach(MIMEText(body, 'html'))
        
        # Note: In production, configure SMTP properly
        # For now, logging the email content
        logger.info(f"Email would be sent: {subject}")
        logger.info(f"Body: {body}")
        return True
    except Exception as e:
        logger.error(f"Email sending failed: {str(e)}")
        return False

@api_router.get("/")
async def root():
    return {"message": "ANTRAL MUN API"}

@api_router.post("/contact")
async def submit_contact(form: ContactForm):
    subject = f"Contact Form - {form.name}"
    body = f"""
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> {form.name}</p>
    <p><strong>Email:</strong> {form.email}</p>
    <p><strong>Phone:</strong> {form.phone}</p>
    <p><strong>Query:</strong></p>
    <p>{form.query}</p>
    """
    send_email(subject, body)
    return {"message": "Contact form submitted successfully"}

@api_router.post("/registration")
async def submit_registration(form: RegistrationForm):
    if not form_status["registration_open"]:
        raise HTTPException(status_code=403, detail="Registration is currently closed")
    
    subject = f"Registration Form - {form.email}"
    body = f"""
    <h2>New Registration</h2>
    <p><strong>Email:</strong> {form.email}</p>
    <p><strong>WhatsApp:</strong> {form.whatsapp}</p>
    <hr>
    <p><strong>Committee 1:</strong> {form.committee1}</p>
    <p><strong>Portfolio Preference 1:</strong> {form.portfolio1_1}</p>
    <p><strong>Portfolio Preference 2:</strong> {form.portfolio1_2}</p>
    <hr>
    <p><strong>Committee 2:</strong> {form.committee2}</p>
    <p><strong>Portfolio Preference 1:</strong> {form.portfolio2_1}</p>
    <p><strong>Portfolio Preference 2:</strong> {form.portfolio2_2}</p>
    """
    send_email(subject, body)
    return {"message": "Registration submitted successfully"}

@api_router.post("/secretariat")
async def submit_secretariat(form: SecretariatForm):
    if not form_status["secretariat_open"]:
        raise HTTPException(status_code=403, detail="Secretariat applications are currently closed")
    
    subject = f"Secretariat Application - {form.name}"
    body = f"""
    <h2>New Secretariat Application</h2>
    <p><strong>Name:</strong> {form.name}</p>
    <p><strong>Email:</strong> {form.email}</p>
    <p><strong>Phone:</strong> {form.phone}</p>
    <p><strong>College:</strong> {form.college}</p>
    <p><strong>Year:</strong> {form.year}</p>
    <p><strong>Experience:</strong> {form.experience}</p>
    <p><strong>Why Join:</strong></p>
    <p>{form.why_join}</p>
    """
    send_email(subject, body)
    return {"message": "Secretariat application submitted successfully"}

@api_router.get("/form-status")
async def get_form_status():
    return form_status

@api_router.post("/admin/form-status")
async def update_form_status(update: FormStatusUpdate):
    if update.registration_open is not None:
        form_status["registration_open"] = update.registration_open
    if update.secretariat_open is not None:
        form_status["secretariat_open"] = update.secretariat_open
    return form_status

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()