ALTER TABLE users
    ADD COLUMN preferred_service_location_id BIGINT NULL,
    ADD CONSTRAINT fk_users_preferred_service_location
        FOREIGN KEY (preferred_service_location_id) REFERENCES service_locations(id);

CREATE INDEX idx_users_preferred_service_location
    ON users (preferred_service_location_id);
