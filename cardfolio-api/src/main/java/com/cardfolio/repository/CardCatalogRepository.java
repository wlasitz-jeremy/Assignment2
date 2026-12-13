package com.cardfolio.repository;

import com.cardfolio.domain.CardCatalog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CardCatalogRepository extends JpaRepository<CardCatalog, Integer> {
    Optional<CardCatalog> findByGame_GameIdAndExternalId(Integer gameId, String externalId);
    List<CardCatalog> findByNameContainingIgnoreCase(String name);
    List<CardCatalog> findByGame_GameIdAndNameContainingIgnoreCase(Integer gameId, String name);
}
