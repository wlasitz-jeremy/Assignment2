package com.cardfolio.domain;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "pokemon_cards")
public class PokemonCard {

    @Id
    @Column(name = "card_id")
    private Integer cardId;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "card_id")
    private Card card;

    private Integer hp;

    @Column(name = "pokemon_type", length = 50)
    private String pokemonType;

    private Boolean holo;
}
