package com.kolesnyk.coffee.configuration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class ApplicationConfiguration {

    @Bean
    public WebClient aiWebClient(AiServiceProperties aiServiceProperties) {
        return WebClient.builder()
                .baseUrl(aiServiceProperties.getBaseUrl())
                .build();
    }

}
