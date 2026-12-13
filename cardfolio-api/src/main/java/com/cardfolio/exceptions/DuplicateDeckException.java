package com.cardfolio.exceptions;

// Thrown when deck already exists
public class DuplicateDeckException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public DuplicateDeckException(String deckName) {
        super(deckName + " already exists.");
    }
}
