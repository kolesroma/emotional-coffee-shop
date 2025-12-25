package com.kolesnyk.coffee.service.impl;

import java.util.Optional;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.kolesnyk.coffee.dto.PrincipalDto;
import com.kolesnyk.coffee.exception.BadRequestException;
import com.kolesnyk.coffee.service.PrincipalFromContextRetriever;

@Service
public class PrincipalFromContextRetrieverImpl implements PrincipalFromContextRetriever {

    @Override
    public PrincipalDto getPrincipalFromContext() {
        return Optional.ofNullable(SecurityContextHolder.getContext().getAuthentication())
                .map(Authentication::getPrincipal)
                .map(PrincipalDto.class::cast)
                .orElseThrow(() -> new BadRequestException("Principal is not present"));
    }

}
