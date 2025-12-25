package com.kolesnyk.coffee.service;

import java.util.List;

import com.kolesnyk.coffee.dto.MenuItemDto;
import com.kolesnyk.coffee.entity.MenuItemType;

public interface MenuItemService {

    List<MenuItemDto> getAllMenuItems(MenuItemType menuItemType);

}
