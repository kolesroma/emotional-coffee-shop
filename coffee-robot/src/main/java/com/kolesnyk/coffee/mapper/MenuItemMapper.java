package com.kolesnyk.coffee.mapper;

import static org.mapstruct.MappingConstants.ComponentModel.SPRING;

import java.util.List;

import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

import com.kolesnyk.coffee.dto.MenuItemDto;
import com.kolesnyk.coffee.entity.MenuItemEntity;

@Mapper(componentModel = SPRING, unmappedTargetPolicy = ReportingPolicy.ERROR)
public interface MenuItemMapper {

    List<MenuItemDto> toMenuItemDtos(List<MenuItemEntity> menuItemEntities);

}
