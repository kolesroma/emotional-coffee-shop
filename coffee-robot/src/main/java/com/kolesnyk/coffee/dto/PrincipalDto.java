package com.kolesnyk.coffee.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PrincipalDto {

    private Long id;
    private String name;
    private String surname;
    private String gender;
    private Integer age;
    private String mail;


}
