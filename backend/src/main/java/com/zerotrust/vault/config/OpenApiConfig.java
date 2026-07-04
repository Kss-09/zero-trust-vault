package com.zerotrust.vault.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI vaultApi() {

        return new OpenAPI()
                .info(new Info()
                        .title("VaultX API")
                        .version("1.0")
                        .description("Zero Trust Secure Document Storage API"));
    }
}