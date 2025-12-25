package com.kolesnyk.coffee.mapper;

import static org.mapstruct.MappingConstants.ComponentModel.SPRING;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

import com.kolesnyk.coffee.dto.CreateUserDto;
import com.kolesnyk.coffee.dto.FaceEmbeddingDto;
import com.kolesnyk.coffee.entity.UserEntity;

@Mapper(componentModel = SPRING, unmappedTargetPolicy = ReportingPolicy.ERROR)
public interface UserMapper {

    @Mapping(target = "orders", ignore = true)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "faceEmbedding", source = "faceEmbeddingDto.faceEmbedding")
    UserEntity fromCreateUserDto(CreateUserDto createUserDto, FaceEmbeddingDto faceEmbeddingDto);

}
