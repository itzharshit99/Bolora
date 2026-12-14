/**
 * Clients, GSTINs, contacts, payment terms, default TDS rate, payer aliases (NAME, UPI_VPA, ACCOUNT_REF).
 *
 * <p>Public entry points live in {@code api}. Everything else in this module is internal and must
 * not be used by other modules (enforced by {@code ModularityTests}).
 */
@org.springframework.modulith.ApplicationModule(displayName = "Customers")
package com.invoicemanagement.customers;
