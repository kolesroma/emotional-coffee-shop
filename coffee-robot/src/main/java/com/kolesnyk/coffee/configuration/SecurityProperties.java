package com.kolesnyk.coffee.configuration;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

@Data
@Validated
@Configuration
@ConfigurationProperties(prefix = "app.security")
public class SecurityProperties {

    @NotEmpty
    private String[] publicUrls;

}
