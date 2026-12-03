package com.flowerconnect.farmer.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FarmerServiceAreaRequest {

    @NotNull(message = "Service area is required")
    @Positive(message = "Service area must be a positive identifier")
    private Long serviceLocationId;
}
