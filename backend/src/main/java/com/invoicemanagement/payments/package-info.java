/**
 * Payment links, gateway webhooks, payments received, allocations to invoices, TDS receivables.
 *
 * <p>Public entry points live in {@code api}. Everything else in this module is internal and must
 * not be used by other modules (enforced by {@code ModularityTests}).
 */
@org.springframework.modulith.ApplicationModule(displayName = "Payments")
package com.invoicemanagement.payments;
