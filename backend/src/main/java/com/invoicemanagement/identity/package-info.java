/**
 * Users, tenants (businesses), memberships, roles, OTP login, CA access grants.
 *
 * <p>Public entry points live in {@code api}. Everything else in this module is internal and must
 * not be used by other modules (enforced by {@code ModularityTests}).
 */
@org.springframework.modulith.ApplicationModule(displayName = "Identity")
package com.invoicemanagement.identity;
