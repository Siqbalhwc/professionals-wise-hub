"""Professionals Wise Hub API.

Phase 1 endpoints:
  GET  /health      quick check that the API is running
  GET  /settings    public contact and social details (read from Supabase)
  POST /inquiries   store a contact-form message in Supabase

The API uses the public anon key only. Supabase row-level security decides what
is allowed: anyone may add an inquiry, nobody but the admin may read one.
"""

import os
import re

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_ANON_KEY = os.environ.get("SUPABASE_ANON_KEY", "")
ALLOWED_ORIGINS = [
    o.strip()
    for o in os.environ.get("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
    if o.strip()
]

app = FastAPI(title="Professionals Wise Hub API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

EMAIL_RE = re.compile(r"^\S+@\S+\.\S+$")


class InquiryIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=200)
    topic: str = Field(default="", max_length=120)
    message: str = Field(min_length=1, max_length=5000)

    @field_validator("name", "message")
    @classmethod
    def not_blank(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("must not be empty")
        return v

    @field_validator("email")
    @classmethod
    def looks_like_email(cls, v: str) -> str:
        v = v.strip()
        if not EMAIL_RE.match(v):
            raise ValueError("invalid email")
        return v


def _headers() -> dict[str, str]:
    if not SUPABASE_URL or not SUPABASE_ANON_KEY:
        raise HTTPException(status_code=503, detail="Server is not configured")
    return {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": f"Bearer {SUPABASE_ANON_KEY}",
        "Content-Type": "application/json",
    }


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/settings")
async def settings() -> dict:
    headers = _headers()
    async with httpx.AsyncClient(timeout=10) as client:
        res = await client.get(
            f"{SUPABASE_URL}/rest/v1/site_settings",
            params={"id": "eq.1", "select": "phone,whatsapp,email,hours,linkedin,instagram,facebook,youtube"},
            headers=headers,
        )
    if res.status_code != 200 or not res.json():
        raise HTTPException(status_code=502, detail="Could not read settings")
    return res.json()[0]


@app.post("/inquiries", status_code=201)
async def create_inquiry(item: InquiryIn) -> dict[str, str]:
    headers = {**_headers(), "Prefer": "return=minimal"}
    async with httpx.AsyncClient(timeout=10) as client:
        res = await client.post(
            f"{SUPABASE_URL}/rest/v1/inquiries",
            json=item.model_dump(),
            headers=headers,
        )
    if res.status_code not in (200, 201, 204):
        raise HTTPException(status_code=502, detail="Could not save the inquiry")
    return {"status": "received"}
