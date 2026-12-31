package com.luminaledger.auth.controller;

import com.luminaledger.auth.model.Expense;
import com.luminaledger.auth.model.User;
import com.luminaledger.auth.repository.ExpenseRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseRepository expenseRepository;

    public ExpenseController(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public record CreateExpenseRequest(
        @NotBlank(message = "Merchant is required") String merchant,
        @Positive(message = "Amount must be positive") double amount,
        String currency,
        @NotBlank(message = "Category is required") String category,
        @NotBlank(message = "Date is required") String date
    ) {}

    public record ExpenseDto(
        UUID id,
        String merchant,
        double amount,
        String currency,
        String category,
        String date
    ) {
        public static ExpenseDto from(Expense e) {
            return new ExpenseDto(
                e.getId(),
                e.getMerchant(),
                e.getAmount(),
                e.getCurrency(),
                e.getCategory(),
                e.getExpenseDate()
            );
        }
    }

    @GetMapping
    public List<ExpenseDto> list(@AuthenticationPrincipal User user) {
        return expenseRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
            .stream()
            .map(ExpenseDto::from)
            .toList();
    }

    @PostMapping
    public ResponseEntity<ExpenseDto> create(
        @AuthenticationPrincipal User user,
        @Valid @RequestBody CreateExpenseRequest req
    ) {
        Expense expense = new Expense();
        expense.setUserId(user.getId());
        expense.setMerchant(req.merchant().trim());
        expense.setAmount(req.amount());
        expense.setCurrency(req.currency() != null && !req.currency().isBlank() ? req.currency().trim() : "₹");
        expense.setCategory(req.category().trim());
        expense.setExpenseDate(req.date().trim());

        Expense saved = expenseRepository.save(expense);
        return ResponseEntity.status(HttpStatus.CREATED).body(ExpenseDto.from(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal User user, @PathVariable UUID id) {
        return expenseRepository.findByIdAndUserId(id, user.getId())
            .map(existing -> {
                expenseRepository.delete(existing);
                return ResponseEntity.noContent().<Void>build();
            })
            .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
