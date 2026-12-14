package com.invoicemanagement;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;
import org.springframework.modulith.docs.Documenter;

/**
 * Fails the build if any module reaches into another module's internals. Also writes module
 * diagrams (PlantUML) to build/spring-modulith-docs.
 */
class ModularityTests {

    private final ApplicationModules modules =
            ApplicationModules.of(InvoiceManagementApplication.class);

    @Test
    void verifiesModularStructure() {
        modules.verify();
    }

    @Test
    void writesDocumentation() {
        new Documenter(modules).writeDocumentation();
    }
}
