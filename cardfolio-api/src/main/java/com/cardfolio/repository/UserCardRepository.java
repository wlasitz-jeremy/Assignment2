package com.cardfolio.repository;

import com.cardfolio.domain.UserCard;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserCardRepository extends JpaRepository<UserCard, Integer> {
    List<UserCard> findByUser_UserId(UUID userId);
    Optional<UserCard> findByUser_UserIdAndCard_CardId(UUID userId, Integer cardId);
}
