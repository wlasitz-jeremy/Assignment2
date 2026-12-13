package com.cardfolio.service;

import com.cardfolio.domain.Card;
import com.cardfolio.domain.Game;
import com.cardfolio.domain.User;
import com.cardfolio.exceptions.CardNotFoundException;
import com.cardfolio.exceptions.InvalidCardDataException;
import com.cardfolio.repository.CardRepository;
import com.cardfolio.repository.GameRepository;
import com.cardfolio.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CardService {

    private final CardRepository cardRepository;
    private final UserRepository userRepository;
    private final GameRepository gameRepository;

    public List<Card> getUserCards(UUID userId) {
        return cardRepository.findByUser_UserId(userId);
    }

    public List<Card> getUserCardsByGame(UUID userId, Integer gameId) {
        return cardRepository.findByUser_UserIdAndGame_GameId(userId, gameId);
    }

    public List<Card> searchUserCards(UUID userId, String name) {
        List<Card> results = cardRepository.findByUser_UserIdAndNameContainingIgnoreCase(userId, name);
        if (results.isEmpty()) {
            throw new CardNotFoundException(name);
        }
        return results;
    }

    @Transactional
    public Card addCard(UUID userId, Integer gameId, Card cardData) {
        if (cardData.getName() == null || cardData.getName().trim().isEmpty()) {
            throw new InvalidCardDataException("Card name cannot be empty.");
        }
        if (cardData.getQuantity() == null || cardData.getQuantity() < 0) {
            throw new InvalidCardDataException("Quantity cannot be negative.");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new InvalidCardDataException("User not found."));
        Game game = gameRepository.findById(gameId)
                .orElseThrow(() -> new InvalidCardDataException("Invalid game ID."));

        cardData.setUser(user);
        cardData.setGame(game);
        return cardRepository.save(cardData);
    }

    @Transactional
    public Card updateCard(UUID userId, Integer cardId, Card updates) {
        Card existing = cardRepository.findById(cardId)
                .filter(c -> c.getUser().getUserId().equals(userId))
                .orElseThrow(() -> new CardNotFoundException("Card ID " + cardId));

        if (updates.getName() != null && !updates.getName().trim().isEmpty()) {
            existing.setName(updates.getName());
        }
        if (updates.getSetCode() != null && !updates.getSetCode().trim().isEmpty()) {
            existing.setSetCode(updates.getSetCode());
        }
        if (updates.getSetName() != null && !updates.getSetName().trim().isEmpty()) {
            existing.setSetName(updates.getSetName());
        }
        if (updates.getCollectorNumber() != null && !updates.getCollectorNumber().trim().isEmpty()) {
            existing.setCollectorNumber(updates.getCollectorNumber());
        }
        if (updates.getRarity() != null && !updates.getRarity().trim().isEmpty()) {
            existing.setRarity(updates.getRarity());
        }
        if (updates.getQuantity() != null) {
            if (updates.getQuantity() < 0) {
                throw new InvalidCardDataException("Quantity cannot be negative.");
            }
            existing.setQuantity(updates.getQuantity());
        }
        if (updates.getCardCondition() != null) {
            existing.setCardCondition(updates.getCardCondition());
        }

        return cardRepository.save(existing);
    }

    @Transactional
    public void deleteCard(UUID userId, Integer cardId) {
        Card existing = cardRepository.findById(cardId)
                .filter(c -> c.getUser().getUserId().equals(userId))
                .orElseThrow(() -> new CardNotFoundException("Card ID " + cardId));
        cardRepository.delete(existing);
    }
}
