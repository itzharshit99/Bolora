/**
 * Cross-cutting infrastructure: audit log, idempotency keys, outbox helpers, file storage, notifications gateway, feature flags.
 *
 * <p>Public entry points live in {@code api}. Everything else in this module is internal and must
 * not be used by other modules (enforced by {@code ModularityTests}).
 */
@org.springframework.modulith.ApplicationModule(displayName = "Platform")
package com.invoicemanagement.platform;
