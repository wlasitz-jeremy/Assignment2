package com.cardfolio.domain;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "sports_cards")
public class SportsCard {

    @Id
    @Column(name = "card_id")
    private Integer cardId;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "card_id")
    private Card card;

    @Column(length = 50)
    private String sport;

    @Column(name = "player_name")
    private String playerName;

    @Column(name = "team_name")
    private String teamName;

    @Column(length = 100)
    private String manufacturer;

    @Column(name = "season_year")
    private Integer seasonYear;

    @Column(name = "rookie_card")
    private Boolean rookieCard;

    private Boolean autograph;

    private Boolean memorabilia;

    @Column(name = "serial_number", length = 50)
    private String serialNumber;
}
