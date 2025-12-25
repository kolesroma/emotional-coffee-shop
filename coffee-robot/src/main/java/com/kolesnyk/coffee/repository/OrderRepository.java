package com.kolesnyk.coffee.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kolesnyk.coffee.entity.OrderEntity;

public interface OrderRepository extends JpaRepository<OrderEntity, Long> {
}
