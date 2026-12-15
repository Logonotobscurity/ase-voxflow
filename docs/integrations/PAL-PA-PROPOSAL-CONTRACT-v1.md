# PAL-PA proposal ingestion contract
## VOXFLOW integration boundary — design note

**Status:** Proposed contract; not implemented  
**Version:** 1.0.0  
**Date:** 15 December 2026  
**Related PAL decision:** PAL-ADR-PA-001

## 1. Purpose

Define a safe, versioned boundary for accepting candidate action proposals from PAL-PA (Permissioned Action Layer). PAL is an upstream interpretation/proposal system. VOXFLOW remains the authority for identity, tenancy, policy, approval, workflow state and execution eligibility.

This document does not claim that PAL integration, production identity verification or external execution currently exists.

## 2. Trust model

Treat every PAL payload as untrusted, including proposals produced by a trusted service.

VOXFLOW MUST derive:
- tenant ID from verified identity and server-side membership;
- actor ID and role from the authenticated request context;
- resource ownership from VOXFLOW repositories;
- policy decision from current VOXFLOW policy;
- approval state from VOXFLOW's approval repository.

VOXFLOW MUST NOT trust proposal-body fields named tenantId, actorId, role, approved, authorized, policyDecision, executionStatus or providerResult.

A PAL workspace identifier may be retained as opaque origin metadata. It is not a tenant mapping.

## 3. Proposed endpoint

Suggested future route:

POST /api/v1/integrations/pal/proposals

The route is not present in the inspected repository and must not be represented as implemented.

Required processing order:
1. Verify service authentication and request audience.
2. Resolve authenticated tenant and actor context.
3. Parse the declared ActionProposalV1 schema strictly.
4. Reject unknown critical fields and unsupported schema versions.
5. Validate evidence references, action capability and field completeness.
6. Deduplicate by producer + proposal ID + immutable version.
7. Persist the original payload digest and provenance.
8. Apply VOXFLOW policy to the authenticated actor, target resource, capability and environment.
9. Deny, request clarification, or create a VOXFLOW-owned approval record.
10. Return a stable proposal/approval reference and status; never execute as a side effect of proposal ingestion.

## 4. ActionProposalV1 minimum contract

Envelope:
- schemaVersion
- proposalId
- producer / producerVersion
- createdAt / expiresAt
- proposalVersion
- contentDigest
- idempotencyKey

Origin and evidence:
- session/capture reference
- modality and provider/model versions
- transcript/source artifact reference or digest
- evidence references with source offsets
- normalization history

Interpretation:
- intent hypothesis
- entities and constraints
- language spans
- alternative interpretations
- field-level uncertainty
- clarification/abstention state

Candidate action:
- capabilityId
- operation
- resource type
- target/destination
- exact arguments
- preconditions
- requested effect
- risk hints

PAL does not send trusted identity, authorization or execution claims.

## 5. VOXFLOW policy decision

Policy evaluation must use the authenticated subject, tenant, role, target resource, requested capability, environment and current policy version. Apply deny-by-default for unregistered tools and cross-tenant references.

Risk hints from PAL are advisory only. Map PAL-M2A risk classes to VOXFLOW policy profiles explicitly; do not assume enum equivalence.

For protected transactions, preserve separation of duties. The requester must not approve their own transaction. Apply the same principle to any other approval class where policy requires independent approval; do not assume the transaction rule automatically covers every workflow resource.

## 6. Approval binding

Create a server-side approval record that binds:
- approval ID and unique nonce/JTI;
- proposal ID and immutable version;
- canonical action digest;
- tenant and requester from verified context;
- approver and separation-of-duties result;
- capability, resource scope and precondition digest;
- policy version;
- decision and timestamps;
- expiry, revocation and consumed state;
- idempotency key and audit correlation.

Canonicalize the complete, VOXFLOW-resolved action deterministically (e.g. RFC 8785 JCS) before hashing. Do not accept an authoritative digest supplied by PAL. A signed short-lived service-to-service envelope may be used, but it does not replace the server-side record. Do not send a reusable approval bearer token to the browser.

At execution, re-resolve the operation, recompute the digest, compare it with the approved digest, re-check policy and preconditions, and atomically claim the approval before dispatch. Any material mutation requires new approval.

## 7. Execution and delivery

Approval means permission to attempt a specific operation; it is not proof of execution or completion.

Keep separate states for:
- proposal accepted;
- policy denied / approval required;
- approved / rejected / expired / revoked;
- execution claimed;
- dispatch accepted;
- provider completed / failed / unknown;
- outcome verified.

Use idempotency keys, durable outbox delivery, provider reconciliation and explicit unknown outcomes. Do not claim exactly-once delivery. The current repository README says the outbox publisher is still a no-op and external payment/ERP effects are not implemented; the live provider path must remain disabled until that changes and is tested.

## 8. Security and acceptance tests

- forged tenant/actor/role in PAL body is ignored;
- request without trusted service identity is rejected;
- proposal from tenant A cannot resolve tenant B resources;
- unknown capability is denied;
- unsupported schema version is rejected;
- duplicate proposal is idempotently deduplicated;
- malformed or missing critical fields do not create executable approvals;
- requester self-approval is denied for protected operations;
- edited payload invalidates the prior approval;
- A-approved/B-executed substitution is rejected;
- expired, revoked, replayed and consumed approval is rejected;
- concurrent execution attempts produce one authorized claim;
- provider timeout does not become success;
- PENDING outbox is never reported as delivered;
- external execution is disabled in demo/memory mode.

## 9. Repository evidence to reconcile before implementation

At the inspected VOXFLOW main commit (6ee24a8, 2 December 2026):
- proposal-only agent command service and bounded runtime exist;
- transaction approval uses a unit-of-work and enforces requester/approver separation;
- production identity verification remains unimplemented;
- external provider/payment/ERP effects remain unimplemented;
- outbox publisher is documented as NoopOutboxPublisher;
- internal AUTHORIZED state is not an external execution receipt.

The integration must be implemented as a separate adapter and tested without weakening the existing tenant, approval or fail-closed boundaries.

## 10. References

- PAL-PA architecture decision: https://github.com/Logonotobscurity/pal/blob/docs/pal-pa-architecture-decision-v1/docs/PAL-PA-ARCHITECTURE-DECISION-v1.md
- RFC 8785 JCS: https://www.rfc-editor.org/rfc/rfc8785
- RFC 7519 JWT: https://www.rfc-editor.org/rfc/rfc7519
- NIST SP 800-162 ABAC: https://csrc.nist.gov/pubs/sp/800/162/upd2/final
- SEAgent: https://arxiv.org/abs/2601.11893
- Loopjacking: https://arxiv.org/abs/2609.21081


## 11. PAL ActionProposalV1 contract alignment

The producer-side Zod schema is maintained in the PAL repository at:
- src/core/schemas/pal-pa-action-proposal-v1.ts
- docs/PAL-PA-ACTION-PROPOSAL-V1.md

The current schema version is 1.0.0. VOXFLOW must not treat successful producer-side validation as sufficient. The receiving adapter must independently validate the payload against a pinned copy or generated, versioned JSON Schema contract and apply the same cross-field invariants.

Consumer-side checks must include:
- strict schema version and unknown-field rejection;
- producer identity from authenticated service credentials, not from the payload producer field alone;
- tenant and actor resolution from verified request context;
- recursive rejection of authority-bearing keys in action arguments, including normalized case, underscore and hyphen variants;
- bounded request body size, JSON nesting, array and object sizes;
- evidence-ID and artifact-provenance resolution;
- expiry and duplicate proposal handling;
- allowlisted capability and operation mapping;
- current tenant/resource authorization and policy evaluation.

Do not hand-maintain a divergent TypeScript copy of the PAL schema. Before implementing the endpoint, agree on the authoritative schema artifact and a reproducible release process for publishing it. A generated JSON Schema plus shared golden fixtures is preferred; producer and consumer validation libraries may differ, but must pass the same fixture suite.

The PAL producer schema intentionally carries no authoritative action digest. It carries only an idempotency key for correlation; VOXFLOW deduplicates using authenticated producer identity + proposal ID + immutable version. VOXFLOW computes the authoritative action digest only after trusted identity, resource resolution and policy-relevant defaults are applied. That digest is bound to the server-side approval record.

The proposed endpoint remains unimplemented. This alignment note is documentation only.


## 12. Transport and API security research notes

The transport-authentication mechanism is a deployment decision, not part of ActionProposalV1. Select it only after the actual hosting/network topology is known.

Options to evaluate:
- Workload identity or OAuth 2.0 client authentication with short-lived, audience-restricted credentials.
- Mutual-TLS client authentication and certificate-bound tokens where the authorization infrastructure supports it (RFC 8705).
- HTTP Message Signatures (RFC 9421) when end-to-end request-component integrity is needed across intermediaries.

TLS remains required. A message signature does not replace authenticated identity, authorization, replay prevention, key rotation or application-level action binding. Do not invent a custom signing format.

The adapter must specifically defend against the OWASP API Security risks relevant to this boundary:
- API1 Broken Object Level Authorization: every proposal, evidence artifact, approval and resource reference is resolved within the authenticated tenant.
- API2 Broken Authentication: the producer service is authenticated independently of payload claims.
- API3 Broken Object Property Level Authorization: proposal fields cannot mass-assign tenant, actor, role, approval or execution properties.
- API4 Unrestricted Resource Consumption: request size, nested JSON, arrays, batch counts, rate and downstream provider spend are bounded.
- API5 Broken Function Level Authorization: capability/operation pairs are allowlisted and policy checked server-side.
- API7 Server Side Request Forgery: never dereference arbitrary URLs or artifact URIs supplied by PAL.
- API10 Unsafe Consumption of APIs: validate all provider and external-service responses before they affect workflow state.

References:
- OWASP API Security Top 10 (2023): https://owasp.org/API-Security/
- OWASP API4 Unrestricted Resource Consumption: https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption/
- RFC 8705, OAuth 2.0 Mutual-TLS Client Authentication: https://www.rfc-editor.org/rfc/rfc8705
- RFC 9421, HTTP Message Signatures: https://www.rfc-editor.org/rfc/rfc9421
- JSON Schema Draft 2020-12: https://json-schema.org/draft/2020-12

These references inform design requirements; they do not certify this implementation.
