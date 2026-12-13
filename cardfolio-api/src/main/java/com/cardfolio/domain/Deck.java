package com.cardfolio.domain;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "decks", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_id", "deck_name"})
})
public class Deck {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "deck_id")
    private Integer deckId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "deck_name", nullable = false, length = 100)
    private String deckName;

    @Column(length = 50)
    private String format;
}
