package com.kolesnyk.coffee.client.impl;

import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.kolesnyk.coffee.client.AiServiceClientProxy;
import com.kolesnyk.coffee.configuration.AiServiceProperties;
import com.kolesnyk.coffee.dto.ErrorDto;
import com.kolesnyk.coffee.dto.FaceEmbeddingDto;
import com.kolesnyk.coffee.dto.ImageBase64Dto;
import com.kolesnyk.coffee.exception.BadRequestException;

import lombok.RequiredArgsConstructor;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class AiServiceClientProxyImpl implements AiServiceClientProxy {

    private final WebClient aiWebClient;
    private final AiServiceProperties aiServiceProperties;

    @Override
    public FaceEmbeddingDto getFaceEmbedding(ImageBase64Dto imageBase64Dto) {
        return aiWebClient.post()
                .uri(aiServiceProperties.getGetFaceEmbedding())
                .bodyValue(imageBase64Dto)
                .retrieve()
                .onStatus(HttpStatusCode::is4xxClientError, response -> response.bodyToMono(ErrorDto.class)
                        .flatMap(errorDto -> Mono.error(new BadRequestException(errorDto.getMessage()))))
                .onStatus(HttpStatusCode::is5xxServerError, response -> response.bodyToMono(ErrorDto.class)
                        .flatMap(errorDto -> Mono.error(new RuntimeException(errorDto.getMessage()))))
                .bodyToMono(FaceEmbeddingDto.class)
                .block();
    }

}
