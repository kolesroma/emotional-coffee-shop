package com.kolesnyk.coffee.service;

import com.kolesnyk.coffee.dto.PrincipalDto;
import com.kolesnyk.coffee.entity.UserEntity;

public interface JwtService {

    String generateToken(UserEntity user);

    PrincipalDto extractPrincipal(String token);

    boolean validateToken(String token);

}
