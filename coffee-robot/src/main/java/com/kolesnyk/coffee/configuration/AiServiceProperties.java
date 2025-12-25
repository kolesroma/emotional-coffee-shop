package com.kolesnyk.coffee.configuration;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
@Validated
@Configuration
@ConfigurationProperties(prefix = "app.services.ai-service")
public class AiServiceProperties {

    @NotBlank
    private String baseUrl;

    @NotBlank
    private String getFaceEmbedding;

}
