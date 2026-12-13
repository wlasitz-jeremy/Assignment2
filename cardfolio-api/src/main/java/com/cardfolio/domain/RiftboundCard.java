package com.cardfolio.domain;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "riftbound_cards")
public class RiftboundCard {

    @Id
    @Column(name = "card_id")
    private Integer cardId;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "card_id")
    private Card card;

    @Column(length = 100)
    private String champion;

    @Column(length = 50)
    private String faction;

    @Column(name = "card_type", length = 50)
    private String cardType;

    private Integer cost;
}
