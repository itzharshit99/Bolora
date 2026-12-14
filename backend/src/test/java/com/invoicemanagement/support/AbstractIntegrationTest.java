package com.invoicemanagement.support;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.test.context.ActiveProfiles;
import org.testcontainers.postgresql.PostgreSQLContainer;

/**
 * Base class for tests that need the full Spring context and a real Postgres.
 *
 * <p>One throwaway Postgres container is started per test JVM (the "singleton container" pattern)
 * and shared by every subclass. Testcontainers' Ryuk sidecar removes it when the JVM exits.
 *
 * <p>{@link ServiceConnection} makes Spring Boot point the DataSource (and therefore Flyway and
 * Hibernate) at this container, overriding DB_URL / DB_USERNAME / DB_PASSWORD from backend/.env,
 * so tests never touch Supabase. Flyway runs every migration on startup, exactly as in production.
 *
 * <p>Subclasses share one cached application context as long as they don't add their own
 * {@code @MockitoBean}s or properties, so only the first test pays the startup cost.
 */
@SpringBootTest
@ActiveProfiles("test")
public abstract class AbstractIntegrationTest {

    @ServiceConnection
    protected static final PostgreSQLContainer POSTGRES =
            new PostgreSQLContainer("postgres:17-alpine") // same major version as Supabase and docker-compose
                    .withDatabaseName("invoice_management")
                    .withUsername("invoice")
                    .withPassword("invoice");

    static {
        POSTGRES.start();
    }
}
