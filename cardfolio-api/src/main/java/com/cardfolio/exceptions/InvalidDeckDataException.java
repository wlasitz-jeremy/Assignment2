package com.cardfolio.exceptions;

// Thrown when invalid data is entered for decks
public class InvalidDeckDataException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public InvalidDeckDataException(String message) {
        super(message);
    }
}
