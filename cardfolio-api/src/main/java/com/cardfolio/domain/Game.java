package com.cardfolio.domain;

import com.cardfolio.domain.enums.GameCategory;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "games")
public class Game {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "game_id")
    private Integer gameId;

    @Column(name = "game_name", nullable = false, unique = true, length = 100)
    private String gameName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private GameCategory category;

    private Boolean active = true;
}
