package com.kolesnyk.coffee.service.impl;

import org.springframework.stereotype.Service;

import com.kolesnyk.coffee.client.AiServiceClientProxy;
import com.kolesnyk.coffee.dto.CreateUserDto;
import com.kolesnyk.coffee.dto.ImageBase64Dto;
import com.kolesnyk.coffee.dto.JwtUserDto;
import com.kolesnyk.coffee.dto.LoginUserDto;
import com.kolesnyk.coffee.exception.BadRequestException;
import com.kolesnyk.coffee.mapper.UserMapper;
import com.kolesnyk.coffee.repository.UserRepository;
import com.kolesnyk.coffee.service.JwtService;
import com.kolesnyk.coffee.service.UserService;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private static final double FACE_RECOGNITION_THRESHOLD = 0.3;

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final AiServiceClientProxy aiServiceClientProxy;
    private final JwtService jwtService;

    @Override
    public JwtUserDto createUser(CreateUserDto createUserDto) {
        var imageBase64Dto = new ImageBase64Dto(createUserDto.getImageBase64());
        var faceEmbeddingDto = aiServiceClientProxy.getFaceEmbedding(imageBase64Dto);
        userRepository.findUserByFaceEmbedding(faceEmbeddingDto.getFaceEmbedding(), FACE_RECOGNITION_THRESHOLD)
                .ifPresent(user -> {
                    throw new BadRequestException("User with such face embedding already exists");
                });
        var newUser = userMapper.fromCreateUserDto(createUserDto, faceEmbeddingDto);
        userRepository.save(newUser);
        var jwt = jwtService.generateToken(newUser);
        return new JwtUserDto(jwt);
    }

    @Override
    public JwtUserDto loginUser(LoginUserDto loginUserDto) {
        var imageBase64Dto = new ImageBase64Dto(loginUserDto.getImageBase64());
        var faceEmbeddingDto = aiServiceClientProxy.getFaceEmbedding(imageBase64Dto);
        var user = userRepository.findUserByFaceEmbedding(faceEmbeddingDto.getFaceEmbedding(), FACE_RECOGNITION_THRESHOLD)
                .orElseThrow(() -> new EntityNotFoundException("User by face embedding not found"));
        var jwt = jwtService.generateToken(user);
        return new JwtUserDto(jwt);
    }

}
