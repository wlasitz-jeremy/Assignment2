package com.cardfolio.exceptions;

// Thrown when requested amount of cards for deck exceeds available amount in inventory
public class InsufficientInventoryException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public InsufficientInventoryException(String cardName, int requested, int available) {
        super("Cannot add " + requested + " copies of " + cardName + ". Only " + available + " available.");
    }
}
