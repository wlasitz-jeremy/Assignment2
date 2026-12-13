package com.cardfolio.service;

import com.cardfolio.domain.*;
import com.cardfolio.exceptions.*;
import com.cardfolio.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DeckService {

    private final DeckRepository deckRepository;
    private final DeckCardRepository deckCardRepository;
    private final CardRepository cardRepository;
    private final UserRepository userRepository;

    public List<Deck> getUserDecks(UUID userId) {
        return deckRepository.findByUser_UserId(userId);
    }

    public List<DeckCard> getDeckContents(UUID userId, Integer deckId) {
        Deck deck = getOwnedDeck(userId, deckId);
        return deckCardRepository.findByDeck_DeckId(deck.getDeckId());
    }

    @Transactional
    public Deck createDeck(UUID userId, String deckName, String format) {
        if (deckName == null || deckName.trim().isEmpty()) {
            throw new InvalidDeckDataException("Deck name cannot be empty.");
        }
        if (deckRepository.existsByUser_UserIdAndDeckNameIgnoreCase(userId, deckName.trim())) {
            throw new DuplicateDeckException(deckName);
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new InvalidDeckDataException("User not found."));

        Deck deck = new Deck();
        deck.setUser(user);
        deck.setDeckName(deckName.trim());
        deck.setFormat(format);
        return deckRepository.save(deck);
    }

    @Transactional
    public Deck updateDeck(UUID userId, Integer deckId, String newName, String newFormat) {
        Deck deck = getOwnedDeck(userId, deckId);

        if (newName != null && !newName.trim().isEmpty()) {
            if (!deck.getDeckName().equalsIgnoreCase(newName.trim())
                    && deckRepository.existsByUser_UserIdAndDeckNameIgnoreCase(userId, newName.trim())) {
                throw new DuplicateDeckException(newName);
            }
            deck.setDeckName(newName.trim());
        }
        if (newFormat != null && !newFormat.trim().isEmpty()) {
            deck.setFormat(newFormat.trim());
        }
        return deckRepository.save(deck);
    }

    @Transactional
    public void deleteDeck(UUID userId, Integer deckId) {
        Deck deck = getOwnedDeck(userId, deckId);
        deckRepository.delete(deck);
    }

    @Transactional
    public DeckCard addCardToDeck(UUID userId, Integer deckId, Integer cardId, int quantityToAdd) {
        if (quantityToAdd <= 0) {
            throw new InvalidDeckDataException("Quantity must be greater than 0.");
        }

        Deck deck = getOwnedDeck(userId, deckId);
        Card card = cardRepository.findById(cardId)
                .filter(c -> c.getUser().getUserId().equals(userId))
                .orElseThrow(() -> new CardNotFoundException("Card ID " + cardId));

        DeckCardId id = new DeckCardId();
        id.setDeckId(deckId);
        id.setCardId(cardId);

        DeckCard deckCard = deckCardRepository.findById(id).orElseGet(() -> {
            DeckCard dc = new DeckCard();
            dc.setId(id);
            dc.setDeck(deck);
            dc.setCard(card);
            dc.setQuantity(0);
            return dc;
        });

        int totalRequested = deckCard.getQuantity() + quantityToAdd;
        if (totalRequested > card.getQuantity()) {
            throw new InsufficientInventoryException(card.getName(), totalRequested, card.getQuantity());
        }

        deckCard.setQuantity(totalRequested);
        return deckCardRepository.save(deckCard);
    }

    @Transactional
    public DeckCard updateDeckCardQuantity(UUID userId, Integer deckId, Integer cardId, int newQuantity) {
        if (newQuantity <= 0) {
            throw new InvalidDeckDataException("Quantity must be greater than 0.");
        }

        getOwnedDeck(userId, deckId);
        Card card = cardRepository.findById(cardId)
                .filter(c -> c.getUser().getUserId().equals(userId))
                .orElseThrow(() -> new CardNotFoundException("Card ID " + cardId));

        DeckCardId id = new DeckCardId();
        id.setDeckId(deckId);
        id.setCardId(cardId);

        DeckCard deckCard = deckCardRepository.findById(id)
                .orElseThrow(() -> new CardNotFoundException(card.getName()));

        if (newQuantity > card.getQuantity()) {
            throw new InsufficientInventoryException(card.getName(), newQuantity, card.getQuantity());
        }

        deckCard.setQuantity(newQuantity);
        return deckCardRepository.save(deckCard);
    }

    @Transactional
    public void removeCardFromDeck(UUID userId, Integer deckId, Integer cardId) {
        getOwnedDeck(userId, deckId);

        DeckCardId id = new DeckCardId();
        id.setDeckId(deckId);
        id.setCardId(cardId);

        DeckCard deckCard = deckCardRepository.findById(id)
                .orElseThrow(() -> new CardNotFoundException("Card ID " + cardId));

        deckCardRepository.delete(deckCard);
    }

    private Deck getOwnedDeck(UUID userId, Integer deckId) {
        return deckRepository.findById(deckId)
                .filter(d -> d.getUser().getUserId().equals(userId))
                .orElseThrow(() -> new DeckNotFoundException("Deck ID " + deckId));
    }
}
