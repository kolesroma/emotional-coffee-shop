package com.kolesnyk.coffee.service.impl;

import java.security.Key;
import java.util.Date;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.kolesnyk.coffee.configuration.JwtProperties;
import com.kolesnyk.coffee.dto.PrincipalDto;
import com.kolesnyk.coffee.entity.UserEntity;
import com.kolesnyk.coffee.service.JwtService;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtServiceImpl implements JwtService {

    private final JwtProperties jwtProperties;
    private final Key key;

    public JwtServiceImpl(JwtProperties jwtProperties) {
        this.jwtProperties = jwtProperties;
        this.key = Keys.hmacShaKeyFor(jwtProperties.getSecret().getBytes());
    }

    @Override
    public String generateToken(UserEntity user) {
        Map<String, Object> customClaims = Map.of("id", user.getId(),
                "name", user.getName(),
                "surname", user.getSurname(),
                "gender", user.getGender(),
                "age", user.getAge(),
                "mail", user.getMail());
        return Jwts.builder()
                .setClaims(customClaims)
                .setSubject(user.getMail())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + jwtProperties.getExpirationTimeMs()))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    @Override
    public PrincipalDto extractPrincipal(String token) {
        Claims claims = Jwts.parserBuilder().setSigningKey(key).build()
                .parseClaimsJws(token)
                .getBody();
        return PrincipalDto.builder()
                .id(claims.get("id", Long.class))
                .name(claims.get("name", String.class))
                .surname(claims.get("surname", String.class))
                .gender(claims.get("gender", String.class))
                .age(claims.get("age", Integer.class))
                .mail(claims.get("mail", String.class))
                .build();
    }

    @Override
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token);
            return true;
        } catch (JwtException e) {
            return false;
        }
    }

}
