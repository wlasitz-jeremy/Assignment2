package com.cardfolio.exceptions;

// Thrown when card does not exist in inventory
public class CardNotFoundException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public CardNotFoundException(String cardName) {
        super(cardName + " does not exist in your inventory yet.");
    }
}
