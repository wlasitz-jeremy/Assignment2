package com.cardfolio.domain;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "card_catalog", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"game_id", "external_id"})
})
public class CardCatalog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "card_id")
    private Integer cardId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "game_id", nullable = false)
    private Game game;

    @Column(name = "external_id", nullable = false, length = 100)
    private String externalId;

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

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "thumbnail_url", length = 500)
    private String thumbnailUrl;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
