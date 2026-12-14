/**
 * Shared kernel: value objects used by every module (Money, Gstin, TenantId, Pan, error types).
 * Keep it small and free of business workflows.
 */
@org.springframework.modulith.ApplicationModule(
    displayName = "Shared kernel",
    type = org.springframework.modulith.ApplicationModule.Type.OPEN)
package com.invoicemanagement.shared;
