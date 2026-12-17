package com.luminaledger.auth.security;

import com.luminaledger.auth.model.AuthProvider;
import com.luminaledger.auth.model.User;
import com.luminaledger.auth.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.util.Map;

@Component
public class OAuth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final String frontendUrl;

    public OAuth2SuccessHandler(
        UserRepository userRepository,
        JwtService jwtService,
        @Value("${app.frontend-url}") String frontendUrl
    ) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.frontendUrl = frontendUrl;
    }

    @Override
    public void onAuthenticationSuccess(
        HttpServletRequest request,
        HttpServletResponse response,
        Authentication authentication
    ) throws IOException {
        OAuth2AuthenticationToken oauthToken = (OAuth2AuthenticationToken) authentication;
        OAuth2User oauthUser = oauthToken.getPrincipal();
        String registrationId = oauthToken.getAuthorizedClientRegistrationId().toUpperCase();
        AuthProvider provider = AuthProvider.valueOf(registrationId);

        Map<String, Object> attributes = oauthUser.getAttributes();
        String email = extractEmail(attributes, provider);
        String name = extractName(attributes, email);
        String avatarUrl = extractAvatar(attributes, provider);
        String providerId = String.valueOf(attributes.getOrDefault("sub", attributes.getOrDefault("id", email)));

        User user = userRepository.findByEmail(email).orElseGet(User::new);
        user.setEmail(email);
        user.setName(name);
        user.setAvatarUrl(avatarUrl);
        user.setProvider(provider);
        user.setProviderId(providerId);
        userRepository.save(user);

        String jwt = jwtService.generateToken(user);
        String redirectUrl = UriComponentsBuilder
            .fromUriString(frontendUrl + "/login")
            .queryParam("token", jwt)
            .build()
            .toUriString();

        getRedirectStrategy().sendRedirect(request, response, redirectUrl);
    }

    private String extractEmail(Map<String, Object> attributes, AuthProvider provider) {
        Object email = attributes.get("email");
        if (email != null && !email.toString().isBlank()) {
            return email.toString().toLowerCase();
        }
        // GitHub fallback if user's email is private
        Object login = attributes.get("login");
        return (login != null ? login.toString() : "oauth-user") + "@" + provider.name().toLowerCase() + ".local";
    }

    private String extractName(Map<String, Object> attributes, String fallbackEmail) {
        Object name = attributes.get("name");
        if (name != null && !name.toString().isBlank()) {
            return name.toString();
        }
        Object login = attributes.get("login");
        return login != null ? login.toString() : fallbackEmail.split("@")[0];
    }

    private String extractAvatar(Map<String, Object> attributes, AuthProvider provider) {
        if (provider == AuthProvider.GOOGLE) {
            Object picture = attributes.get("picture");
            return picture != null ? picture.toString() : null;
        }
        Object avatar = attributes.get("avatar_url");
        return avatar != null ? avatar.toString() : null;
    }
}
