package com.cardfolio.exceptions;

// Thrown when deck does not exist
public class DeckNotFoundException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public DeckNotFoundException(String deckName) {
        super("Deck '" + deckName + "' does not exist yet.");
    }
}
