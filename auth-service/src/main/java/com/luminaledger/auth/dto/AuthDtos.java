package com.luminaledger.auth.dto;

import com.luminaledger.auth.model.AuthProvider;
import com.luminaledger.auth.model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public final class AuthDtos {
    private AuthDtos() {}

    public record RegisterRequest(
        @NotBlank(message = "Name is required")
        String name,
        @NotBlank(message = "Email is required")
        @Email(message = "Valid email is required")
        String email,
        @NotBlank(message = "Password is required")
        @Size(min = 6, message = "Password must be at least 6 characters")
        String password
    ) {}

    public record LoginRequest(
        @NotBlank(message = "Email is required")
        @Email(message = "Valid email is required")
        String email,
        @NotBlank(message = "Password is required")
        String password
    ) {}

    public record UserDto(
        UUID id,
        String email,
        String name,
        String avatarUrl,
        AuthProvider provider,
        String role
    ) {
        public static UserDto from(User user) {
            return new UserDto(
                user.getId(),
                user.getEmail(),
                user.getName(),
                user.getAvatarUrl(),
                user.getProvider(),
                user.getRole()
            );
        }
    }

    public record AuthResponse(
        String token,
        UserDto user
    ) {}

    public record ErrorResponse(
        String message
    ) {}
}
