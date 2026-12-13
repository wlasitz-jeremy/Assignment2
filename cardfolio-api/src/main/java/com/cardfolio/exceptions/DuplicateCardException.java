package com.cardfolio.exceptions;

// Thrown when card already exists in inventory
public class DuplicateCardException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public DuplicateCardException(String cardName) {
        super(cardName + " already exists.");
    }
}
