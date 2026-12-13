package com.cardfolio.domain;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "lorcana_cards")
public class LorcanaCard {

    @Id
    @Column(name = "card_id")
    private Integer cardId;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "card_id")
    private Card card;

    @Column(name = "ink_cost")
    private Integer inkCost;

    private Boolean inkable;

    @Column(name = "lore_value")
    private Integer loreValue;

    private Integer strength;

    private Integer willpower;

    @Column(name = "card_type", length = 50)
    private String cardType;

    @Column(name = "ink_color", length = 50)
    private String inkColor;
}
