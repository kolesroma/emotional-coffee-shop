package com.kolesnyk.coffee.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.kolesnyk.coffee.dto.ListResponseDto;
import com.kolesnyk.coffee.dto.MenuItemDto;
import com.kolesnyk.coffee.entity.MenuItemType;
import com.kolesnyk.coffee.service.MenuItemService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/menu-items")
public class MenuItemController {

    private final MenuItemService menuItemService;

    @GetMapping
    public ListResponseDto<MenuItemDto> getAllMenuItems(MenuItemType menuItemType) {
        log.info("Getting all menu items");
        var menuItems = menuItemService.getAllMenuItems(menuItemType);
        return new ListResponseDto<>(menuItems);
    }

}
