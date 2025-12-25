package com.kolesnyk.coffee.controller.global;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import com.kolesnyk.coffee.dto.ErrorDto;
import com.kolesnyk.coffee.exception.BadRequestException;

import jakarta.persistence.EntityNotFoundException;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@ControllerAdvice
public class GlobalControllerAdvice {

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorDto> exception(Exception e) {
        log.warn("Unexpected server error occurred", e);
        return ResponseEntity.internalServerError()
                .body(new ErrorDto("Unexpected server error occurred"));
    }

    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<ErrorDto> badRequest(BadRequestException e) {
        log.warn("Bad request error occurred", e);
        return ResponseEntity.badRequest()
                .body(new ErrorDto(e.getMessage()));
    }

    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<ErrorDto> entityNotFound(EntityNotFoundException e) {
        log.warn("Entity not found error occurred", e);
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ErrorDto(e.getMessage()));
    }

}
