ALTER TABLE users
    ADD COLUMN farmer_service_location_id BIGINT NULL,
    ADD CONSTRAINT fk_users_farmer_service_location
        FOREIGN KEY (farmer_service_location_id) REFERENCES service_locations (id);

CREATE INDEX idx_users_farmer_service_location
    ON users (farmer_service_location_id);
