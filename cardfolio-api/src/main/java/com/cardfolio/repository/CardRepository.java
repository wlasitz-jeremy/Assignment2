package com.cardfolio.repository;

import com.cardfolio.domain.Card;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface CardRepository extends JpaRepository<Card, Integer> {
    List<Card> findByUser_UserId(UUID userId);
    List<Card> findByUser_UserIdAndGame_GameId(UUID userId, Integer gameId);
    List<Card> findByUser_UserIdAndNameContainingIgnoreCase(UUID userId, String name);
}
