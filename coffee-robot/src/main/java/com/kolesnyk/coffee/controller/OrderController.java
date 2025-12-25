package com.kolesnyk.coffee.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.kolesnyk.coffee.dto.CreateOrderDto;
import com.kolesnyk.coffee.dto.OrderIdDto;
import com.kolesnyk.coffee.service.OrderService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/orders")
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public OrderIdDto createOrder(@RequestBody CreateOrderDto createOrderDto) {
        log.info("Creating order {}", createOrderDto);
        return orderService.createOrder(createOrderDto);
    }

}
