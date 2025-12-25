from typing import List

from pydantic import BaseModel


class EmotionsRequest(BaseModel):
    emotions: List[str]
