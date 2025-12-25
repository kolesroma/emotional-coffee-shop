package com.kolesnyk.coffee.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.kolesnyk.coffee.dto.CreateUserDto;
import com.kolesnyk.coffee.dto.JwtUserDto;
import com.kolesnyk.coffee.dto.LoginUserDto;
import com.kolesnyk.coffee.service.UserService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserService userService;

    @PostMapping
    public JwtUserDto createUser(@RequestBody CreateUserDto createUserDto) {
        log.info("Creating user {}", createUserDto);
        return userService.createUser(createUserDto);
    }

    @PostMapping("/login")
    public JwtUserDto loginUser(@RequestBody LoginUserDto loginUserDto) {
        log.info("Login user {}", loginUserDto);
        return userService.loginUser(loginUserDto);
    }

    @GetMapping("/hello")
    public String hello() {
        return "Hello World";
    }

}
