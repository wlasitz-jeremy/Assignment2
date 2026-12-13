package com.cardfolio.repository;

import com.cardfolio.domain.DeckCard;
import com.cardfolio.domain.DeckCardId;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DeckCardRepository extends JpaRepository<DeckCard, DeckCardId> {
    List<DeckCard> findByDeck_DeckId(Integer deckId);
}
