package com.kolesnyk.coffee.service;

import com.kolesnyk.coffee.dto.CreateUserDto;
import com.kolesnyk.coffee.dto.JwtUserDto;
import com.kolesnyk.coffee.dto.LoginUserDto;

public interface UserService {

    JwtUserDto createUser(CreateUserDto createUserDto);

    JwtUserDto loginUser(LoginUserDto loginUserDto);

}
