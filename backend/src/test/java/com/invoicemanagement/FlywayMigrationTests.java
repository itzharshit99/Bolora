package com.invoicemanagement;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.invoicemanagement.support.AbstractIntegrationTest;
import java.util.UUID;
import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;

/** Boots the app against a fresh Postgres and checks that every migration applied cleanly. */
class FlywayMigrationTests extends AbstractIntegrationTest {

    @Autowired Flyway flyway;
    @Autowired JdbcTemplate jdbc;

    @Test
    void allMigrationsAreApplied() {
        assertThat(flyway.info().pending()).isEmpty();
        assertThat(flyway.info().current().getVersion().getVersion()).isEqualTo("1");
    }

    @Test
    void tenantsTableLivesInAppSchema() {
        UUID id = jdbc.queryForObject(
                "INSERT INTO app.tenants (legal_name, gstin, pan, state_code) "
                        + "VALUES ('Acme Traders Pvt Ltd', '27AAPFU0939F1ZV', 'AAPFU0939F', '27') RETURNING id",
                UUID.class);

        assertThat(id).isNotNull();
        assertThat(jdbc.queryForObject("SELECT status FROM app.tenants WHERE id = ?", String.class, id))
                .isEqualTo("ACTIVE");
    }

    @Test
    void rejectsMalformedGstin() {
        assertThatThrownBy(() -> jdbc.update(
                        "INSERT INTO app.tenants (legal_name, gstin) VALUES ('Bad Co', 'NOT-A-GSTIN')"))
                .isInstanceOf(DataIntegrityViolationException.class);
    }
}
