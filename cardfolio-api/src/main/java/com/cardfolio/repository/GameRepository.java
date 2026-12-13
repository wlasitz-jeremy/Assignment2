package com.cardfolio.repository;

import com.cardfolio.domain.Game;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface GameRepository extends JpaRepository<Game, Integer> {
    List<Game> findByActiveTrue();
    Optional<Game> findByGameName(String gameName);
}
