from pydantic import BaseModel


class ErrorDto(BaseModel):
    message: str


class BadRequestException(Exception):
    def __init__(self, message: str):
        self.message = message
