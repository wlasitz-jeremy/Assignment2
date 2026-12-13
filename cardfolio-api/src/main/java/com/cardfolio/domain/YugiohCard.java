package com.cardfolio.domain;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "yugioh_cards")
public class YugiohCard {

    @Id
    @Column(name = "card_id")
    private Integer cardId;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "card_id")
    private Card card;

    @Column(name = "attribute_name", length = 50)
    private String attributeName;

    @Column(name = "monster_type", length = 100)
    private String monsterType;

    @Column(name = "level_rank")
    private Integer levelRank;

    private Integer atk;

    private Integer def;

    @Column(name = "card_type", length = 100)
    private String cardType;
}
