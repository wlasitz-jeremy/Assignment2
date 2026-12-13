package com.cardfolio.domain;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "mtg_cards")
public class MtgCard {

    @Id
    @Column(name = "card_id")
    private Integer cardId;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "card_id")
    private Card card;

    @Column(length = 20)
    private String foil;

    @Column(name = "scryfall_id", length = 100)
    private String scryfallId;
}
