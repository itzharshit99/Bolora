/**
 * Invoices, line items, GST calculation, numbering series, recurring schedules, credit notes, PDF rendering.
 *
 * <p>Public entry points live in {@code api}. Everything else in this module is internal and must
 * not be used by other modules (enforced by {@code ModularityTests}).
 */
@org.springframework.modulith.ApplicationModule(displayName = "Invoicing")
package com.invoicemanagement.invoicing;
