package com.springease.auth.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "springease.security.jwt")
public class SpringEaseSecurityProperties {

    private String secret = "SpringEaseDefaultSecretKeyMustBeAtLeast32BytesLongForHS256Algorithm2026";
    private long expiration = 86400000; // 24 hours in ms

    public String getSecret() {
        return secret;
    }

    public void setSecret(String secret) {
        this.secret = secret;
    }

    public long getExpiration() {
        return expiration;
    }

    public void setExpiration(long expiration) {
        this.expiration = expiration;
    }
}
