package com.cardfolio.domain;

import com.cardfolio.domain.enums.CardCondition;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "cards")
public class Card {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "card_id")
    private Integer cardId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "game_id", nullable = false)
    private Game game;

    @Column(nullable = false)
    private String name;

    @Column(name = "set_code", length = 25)
    private String setCode;

    @Column(name = "set_name")
    private String setName;

    @Column(name = "collector_number", length = 50)
    private String collectorNumber;

    @Column(length = 50)
    private String rarity;

    @Column(nullable = false)
    private Integer quantity = 0;

    @Column(name = "card_condition", length = 30)
    private CardCondition cardCondition;
}
