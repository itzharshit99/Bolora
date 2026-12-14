/**
 * Reminder sequences, outbound WhatsApp/email messages, delivery status, statements of account.
 *
 * <p>Public entry points live in {@code api}. Everything else in this module is internal and must
 * not be used by other modules (enforced by {@code ModularityTests}).
 */
@org.springframework.modulith.ApplicationModule(displayName = "Collections")
package com.invoicemanagement.collections;
