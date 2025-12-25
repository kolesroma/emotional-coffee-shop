package com.kolesnyk.coffee.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreateUserDto {

    private String name;
    private String surname;
    private String gender;
    private Integer age;
    private String mail;

    @ToString.Exclude
    private String imageBase64;

}
