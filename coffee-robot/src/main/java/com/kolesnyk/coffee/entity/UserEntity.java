package com.kolesnyk.coffee.entity;

import java.util.List;

import org.hibernate.annotations.Array;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class UserEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String name;

    @Column(nullable = false, length = 255)
    private String surname;

    @Column(length = 50)
    private String gender;

    @Column(name = "age")
    private Integer age;

    @Column(nullable = false, unique = true, length = 255)
    private String mail;

    @Column(columnDefinition = "vector(128)")
    @JdbcTypeCode(SqlTypes.VECTOR)
    @Array(length = 128)
    private float[] faceEmbedding;

    @OneToMany(fetch = FetchType.LAZY)
    private List<OrderEntity> orders;

}
