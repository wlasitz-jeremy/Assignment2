package com.cardfolio.exceptions;

// Thrown when invalid data is entered for cards
public class InvalidCardDataException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public InvalidCardDataException(String message) {
        super(message);
    }
}
