package com.kolesnyk.coffee.client;

import com.kolesnyk.coffee.dto.FaceEmbeddingDto;
import com.kolesnyk.coffee.dto.ImageBase64Dto;

public interface AiServiceClientProxy {

    FaceEmbeddingDto getFaceEmbedding(ImageBase64Dto imageBase64Dto);

}
