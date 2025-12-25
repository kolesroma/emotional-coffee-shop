package com.kolesnyk.coffee.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.kolesnyk.coffee.dto.MenuItemDto;
import com.kolesnyk.coffee.entity.MenuItemType;
import com.kolesnyk.coffee.mapper.MenuItemMapper;
import com.kolesnyk.coffee.repository.MenuItemRepository;
import com.kolesnyk.coffee.service.MenuItemService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MenuItemServiceImpl implements MenuItemService {

    private final MenuItemRepository menuItemRepository;
    private final MenuItemMapper menuItemMapper;

    @Override
    public List<MenuItemDto> getAllMenuItems(MenuItemType menuItemType) {
        if (menuItemType == null) {
            var menuItems = menuItemRepository.findAll();
            return menuItemMapper.toMenuItemDtos(menuItems);
        }
        var menuItems = menuItemRepository.findAllByType(menuItemType);
        return menuItemMapper.toMenuItemDtos(menuItems);
    }

}
