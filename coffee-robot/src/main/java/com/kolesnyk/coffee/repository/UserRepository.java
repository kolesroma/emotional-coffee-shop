package com.kolesnyk.coffee.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.kolesnyk.coffee.entity.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Long> {

    @Query("""
            SELECT u
            FROM UserEntity u
            WHERE euclidean_distance(u.faceEmbedding, :faceEmbedding) < :threshold
            ORDER BY euclidean_distance(u.faceEmbedding, :faceEmbedding)
            LIMIT 1
            """)
    Optional<UserEntity> findUserByFaceEmbedding(float[] faceEmbedding, double threshold);

}
