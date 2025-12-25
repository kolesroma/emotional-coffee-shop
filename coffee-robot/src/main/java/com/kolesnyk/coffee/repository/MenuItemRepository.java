package com.kolesnyk.coffee.repository;

import java.util.List;
import java.util.Set;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kolesnyk.coffee.entity.MenuItemEntity;
import com.kolesnyk.coffee.entity.MenuItemType;

public interface MenuItemRepository extends JpaRepository<MenuItemEntity, Long> {

    List<MenuItemEntity> findAllByType(MenuItemType menuItemType);

    List<MenuItemEntity> findAllByIdIn(Set<Long> menuItemIds);

}
