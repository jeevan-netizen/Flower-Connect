package com.flowerconnect.domain;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "role_id", nullable = false)
    private Role role;

    @Column(name = "email", length = 255, nullable = false, unique = true)
    private String email;

    @Column(name = "password_hash", length = 255, nullable = false)
    private String passwordHash;

    @Column(name = "full_name", length = 128, nullable = false)
    private String fullName;

    @Column(name = "phone", length = 32, unique = true)
    private String phone;

    @Column(name = "address", length = 255)
    private String address;

    /** Farmer service area; null for non-farmers and legacy accounts awaiting setup. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmer_service_location_id")
    private ServiceLocation farmerServiceLocation;

    /** Customer's preferred browsing and delivery city/area; null until selected. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "preferred_service_location_id")
    private ServiceLocation preferredServiceLocation;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private Status status;

    public enum Status {
        ACTIVE, SUSPENDED, DISABLED
    }

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;
}
