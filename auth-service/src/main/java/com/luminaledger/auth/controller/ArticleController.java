package com.luminaledger.auth.controller;

import com.luminaledger.auth.model.Article;
import com.luminaledger.auth.model.User;
import com.luminaledger.auth.repository.ArticleRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/articles")
public class ArticleController {

    private final ArticleRepository articleRepository;

    public ArticleController(ArticleRepository articleRepository) {
        this.articleRepository = articleRepository;
    }

    public record CreateArticleRequest(
        @NotBlank(message = "Title is required") String title,
        @NotBlank(message = "Summary is required") String summary,
        @NotBlank(message = "Content is required") String content,
        @NotBlank(message = "Category is required") String category,
        String author,
        @NotBlank(message = "Date is required") String date,
        String readTime,
        List<String> tags
    ) {}

    public record ArticleDto(
        UUID id,
        String title,
        String summary,
        String content,
        String category,
        String author,
        String date,
        String readTime,
        List<String> tags
    ) {
        public static ArticleDto from(Article a) {
            List<String> tagList = (a.getTags() == null || a.getTags().isBlank())
                ? List.of()
                : Arrays.stream(a.getTags().split(",")).map(String::trim).filter(s -> !s.isEmpty()).toList();
            return new ArticleDto(
                a.getId(),
                a.getTitle(),
                a.getSummary(),
                a.getContent(),
                a.getCategory(),
                a.getAuthor(),
                a.getPublishedDate(),
                a.getReadTime(),
                tagList
            );
        }
    }

    @GetMapping
    public List<ArticleDto> list(@AuthenticationPrincipal User user) {
        return articleRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
            .stream()
            .map(ArticleDto::from)
            .toList();
    }

    @PostMapping
    public ResponseEntity<ArticleDto> create(
        @AuthenticationPrincipal User user,
        @Valid @RequestBody CreateArticleRequest req
    ) {
        Article article = new Article();
        article.setUserId(user.getId());
        article.setTitle(req.title().trim());
        article.setSummary(req.summary().trim());
        article.setContent(req.content().trim());
        article.setCategory(req.category().trim());
        article.setAuthor(req.author() != null && !req.author().isBlank() ? req.author().trim() : user.getName());
        article.setPublishedDate(req.date().trim());
        article.setReadTime(req.readTime() != null && !req.readTime().isBlank() ? req.readTime().trim() : "3 min read");
        article.setTags(req.tags() != null ? String.join(",", req.tags()) : "");

        Article saved = articleRepository.save(article);
        return ResponseEntity.status(HttpStatus.CREATED).body(ArticleDto.from(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal User user, @PathVariable UUID id) {
        return articleRepository.findByIdAndUserId(id, user.getId())
            .map(existing -> {
                articleRepository.delete(existing);
                return ResponseEntity.noContent().<Void>build();
            })
            .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
