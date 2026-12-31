package com.luminaledger.auth.repository;

import com.luminaledger.auth.model.Article;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ArticleRepository extends JpaRepository<Article, UUID> {
    List<Article> findByUserIdOrderByCreatedAtDesc(UUID userId);
    Optional<Article> findByIdAndUserId(UUID id, UUID userId);
}
