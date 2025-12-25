package com.kolesnyk.coffee.service.impl;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.kolesnyk.coffee.dto.CreateOrderDetailsDto;
import com.kolesnyk.coffee.dto.CreateOrderDto;
import com.kolesnyk.coffee.dto.OrderIdDto;
import com.kolesnyk.coffee.dto.PrincipalDto;
import com.kolesnyk.coffee.entity.MenuItemEntity;
import com.kolesnyk.coffee.entity.OrderDetailsEntity;
import com.kolesnyk.coffee.entity.OrderEntity;
import com.kolesnyk.coffee.entity.UserEntity;
import com.kolesnyk.coffee.exception.BadRequestException;
import com.kolesnyk.coffee.repository.MenuItemRepository;
import com.kolesnyk.coffee.repository.OrderRepository;
import com.kolesnyk.coffee.service.OrderService;
import com.kolesnyk.coffee.service.PrincipalFromContextRetriever;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final MenuItemRepository menuItemRepository;
    private final PrincipalFromContextRetriever principalFromContextRetriever;

    @Override
    public OrderIdDto createOrder(CreateOrderDto createOrderDto) {
        List<CreateOrderDetailsDto> orderedItems = createOrderDto.getOrderedItems();

        Set<Long> menuItemIds = orderedItems.stream()
                .map(CreateOrderDetailsDto::getMenuItemId)
                .collect(Collectors.toSet());

        List<MenuItemEntity> menuItems = menuItemRepository.findAllByIdIn(menuItemIds);

        Map<Long, MenuItemEntity> menuItemByIdMap = menuItems.stream()
                .collect(Collectors.toMap(MenuItemEntity::getId, Function.identity()));

        List<OrderDetailsEntity> orderDetailsList = orderedItems.stream()
                .map(orderedItem -> getOrderDetailsByOrderedItem(orderedItem, menuItemByIdMap))
                .toList();

        int totalPrice = (int) orderDetailsList.stream()
                .mapToDouble(OrderDetailsEntity::getPrice)
                .sum();

        PrincipalDto principal = principalFromContextRetriever.getPrincipalFromContext();

        OrderEntity order = OrderEntity.builder()
                .user(UserEntity.builder().id(principal.getId()).build())
                .totalPrice(totalPrice)
                .build();
        order.setOrderDetails(orderDetailsList);

        orderRepository.save(order);
        return new OrderIdDto(order.getId());
    }

    private static OrderDetailsEntity getOrderDetailsByOrderedItem(CreateOrderDetailsDto orderedItem, Map<Long, MenuItemEntity> menuItemByIdMap) {
        MenuItemEntity menuItem = Optional.ofNullable(menuItemByIdMap.get(orderedItem.getMenuItemId()))
                .orElseThrow(() -> new BadRequestException("Menu item not found by id: %s".formatted(orderedItem.getMenuItemId())));
        Integer quantity = orderedItem.getQuantity();
        return OrderDetailsEntity.builder()
                .menuItem(menuItem)
                .quantity(quantity)
                .price(menuItem.getPrice() * quantity)
                .build();
    }

}
