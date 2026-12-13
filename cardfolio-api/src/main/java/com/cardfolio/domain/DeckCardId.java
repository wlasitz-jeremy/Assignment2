package com.cardfolio.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.Data;
import java.io.Serializable;

@Data
@Embeddable
public class DeckCardId implements Serializable {

    @Column(name = "deck_id")
    private Integer deckId;

    @Column(name = "card_id")
    private Integer cardId;
}
