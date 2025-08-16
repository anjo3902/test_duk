from fastapi import FastAPI
from pydantic import BaseModel
from better_profanity import profanity

# Initialize FastAPI app
app = FastAPI(title="WhatTheDUK Vulgarity Detection API")

# Initialize profanity filter
profanity.load_censor_words()

# Add extra campus-specific or Malayalam slang here
custom_bad_words = ["oomb", "myr", "thantha"]  # Example
profanity.add_censor_words(custom_bad_words)

# Input model
class Message(BaseModel):
    text: str

@app.post("/check_message")
def check_message(message: Message):
    """
    Endpoint to check if a message contains vulgar/indecent content.
    """
    censored_text = profanity.censor(message.text)
    is_offensive = message.text != censored_text

    return {
        "original_text": message.text,
        "censored_text": censored_text,
        "offensive": is_offensive
    }

@app.get("/")
def root():
    return {"message": "WhatTheDUK Vulgarity Detection API is running!"}
