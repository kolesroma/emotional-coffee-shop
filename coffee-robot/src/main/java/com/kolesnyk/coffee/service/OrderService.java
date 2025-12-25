package com.kolesnyk.coffee.service;

import com.kolesnyk.coffee.dto.CreateOrderDto;
import com.kolesnyk.coffee.dto.OrderIdDto;

public interface OrderService {

    OrderIdDto createOrder(CreateOrderDto createOrderDto);

}
