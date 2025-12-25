import base64
from io import BytesIO

import face_recognition
import numpy as np
from PIL import Image
from fastapi import FastAPI
from pydantic import BaseModel
from starlette.responses import JSONResponse

from app.exceptions import BadRequestException, ErrorDto

app = FastAPI()


class ImageRequest(BaseModel):
    imageBase64: str


class EmbeddingResponse(BaseModel):
    faceEmbedding: list[float]


@app.post("/api/v1/face/embedding", response_model=EmbeddingResponse)
def get_embedding(req: ImageRequest):
    img_bytes = base64.b64decode(req.imageBase64)
    image = Image.open(BytesIO(img_bytes)).convert("RGB")

    img_np = np.array(image)
    encodings = face_recognition.face_encodings(img_np)
    if not encodings:
        raise BadRequestException("No face found in image")

    return {"faceEmbedding": encodings[0].tolist()}


@app.exception_handler(Exception)
async def generic_exception_handler(request, exc: Exception):
    print("Generic Exception occurred: ", exc)
    return JSONResponse(status_code=500, content=ErrorDto(message="Internal server error").model_dump())


@app.exception_handler(BadRequestException)
async def bad_request_exception_handler(request, exc: BadRequestException):
    print("Bad Request occurred: ", exc)
    return JSONResponse(status_code=400, content=ErrorDto(message=exc.message).model_dump())
