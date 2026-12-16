# VOXFLOW — PAL-PA ActionProposalV1 consumer conformance plan

Status: Consumer conformance plan; adapter not implemented  
Contract: PAL ActionProposalV1 1.0.0  
Producer source: `Logonotobscurity/pal`

## 1. Consumer ownership

VOXFLOW is an independent trust boundary. It MUST NOT import or execute PAL code as its validator, trust PAL's successful Zod parse, or treat producer-supplied identity and risk hints as authoritative.

The consumer pins a released JSON Schema Draft 2020-12 artifact and separately implements every cross-field invariant listed in the producer contract. The pinned artifact must identify the exact PAL commit, schema version, generator version and checksum.

## 2. Intake processing order

When the adapter is implemented, processing MUST occur in this order:
1. Enforce transport/body-size limits before parsing.
2. Authenticate the calling workload and validate audience, expiry and replay protections.
3. Resolve tenant and actor from trusted VOXFLOW identity and membership records.
4. Strictly parse JSON and reject duplicate property names where the parser supports detection.
5. Reject unsupported schema versions and unknown fields.
6. Validate against the pinned Draft 2020-12 schema.
7. Apply independent cross-field and recursive argument invariants.
8. Resolve evidence/artifact references through tenant-scoped VOXFLOW storage; never dereference arbitrary URLs.
9. Map capability/operation to a server-side allowlist; deny unknown pairs.
10. Deduplicate by authenticated producer identity + proposal ID + immutable proposal version.
11. Persist the received proposal and provenance as non-executable input.
12. Apply current VOXFLOW policy and create a VOXFLOW-owned approval record only when policy requires and permits it.

Proposal ingestion MUST NOT dispatch tools, providers, payments, messages, or external side effects.

## 3. Required independent invariants

The consumer must test:
- expiry strictly later than creation;
- unique evidence and source artifact references;
- ordered provenance-chain inputs and unique outputs;
- evidence artifact references contained in the provenance chain;
- all evidence IDs referenced by interpretation/action/uncertainty resolve;
- language spans have valid positive ranges and declared evidence;
- clarification and abstention dispositions have required content;
- ready disposition contains no unresolved uncertainty;
- recursive reserved authority-key rejection after punctuation/case normalization;
- bounded JSON nodes, depth, string length, array size, object property count and key length;
- strict rejection of unknown fields.

A successful JSON Schema validation is necessary but not sufficient.

## 4. Adversarial consumer cases

The shared invalid fixture suite must be supplemented with VOXFLOW-only trust-boundary tests:
- body claims tenant A while authenticated identity resolves tenant B;
- body claims actor/role/approval/policy/execution state;
- producer identity differs from authenticated workload identity;
- evidence reference points to another tenant;
- capability/operation pair is not registered;
- expired proposal and replayed proposal;
- same proposal ID with conflicting immutable version or payload;
- oversized or deeply nested JSON;
- duplicate JSON property names;
- malformed or unsupported schema version;
- arbitrary URL or remote artifact URI in untrusted content.

The expected result is rejection or safe quarantine; no executable approval is created.

## 5. Shared fixture protocol

For every fixture, record:
- fixture ID;
- path and SHA-256;
- expected structural result;
- expected invariant result;
- expected consumer disposition;
- invariant identifiers exercised.

Both repositories must run the same shared fixtures. Do not copy fixtures manually into two divergent directories; pin a released PAL contract bundle or immutable commit reference.

## 6. Approval and execution separation

If a proposal passes intake:
- VOXFLOW resolves current tenant, actor, role, resource and policy.
- VOXFLOW constructs the canonical action from the resolved operation and computes the authoritative digest itself.
- A VOXFLOW-owned approval record binds proposal ID/version, tenant/requester, action digest, resource scope, policy version, approver, expiry, revocation and consumed state.
- Execution re-resolves the action, recomputes the digest, rechecks policy/preconditions and atomically claims the approval.
- Material changes require new approval.

The PAL payload cannot carry trusted tenant/actor identity, approval state, authorization, execution status or provider result. PAL risk hints remain advisory.

## 7. Release gates

Do not enable the adapter until:
- PAL contract release and checksum are pinned;
- all shared valid/invalid fixtures pass independently;
- consumer-only adversarial tests pass;
- trusted workload identity and tenant/actor resolution exist;
- idempotency/replay behavior is demonstrated;
- approval binding and audit records are tested;
- the no-op outbox is not mistaken for delivery;
- simulation produces an auditable receipt;
- PAL's P0 credential incident is independently closed.

## 8. Current status

This document is a test and implementation contract only. It does not claim a JSON Schema artifact, fixture suite, validator, ingestion endpoint, authentication mechanism, or PAL integration exists. CI execution remains unverified; record results only from actual workflow logs.
