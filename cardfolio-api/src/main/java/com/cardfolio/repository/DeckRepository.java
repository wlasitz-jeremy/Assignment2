package com.cardfolio.repository;

import com.cardfolio.domain.Deck;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface DeckRepository extends JpaRepository<Deck, Integer> {
    List<Deck> findByUser_UserId(UUID userId);
    boolean existsByUser_UserIdAndDeckNameIgnoreCase(UUID userId, String deckName);
}
