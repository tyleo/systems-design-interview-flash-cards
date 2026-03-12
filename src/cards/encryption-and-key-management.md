# Encryption & Key Management

Protecting data confidentiality through encryption at rest and in transit, with proper key lifecycle management.

## At Rest vs In Transit

| | At Rest | In Transit |
|--|---------|-----------|
| **What** | Data stored on disk (DB, S3) | Data moving over network |
| **How** | AES-256 (symmetric) | TLS 1.3 (symmetric + asymmetric) |
| **Threat** | Stolen disks, unauthorized access | Eavesdropping, MITM |

## Symmetric vs Asymmetric

| | Symmetric | Asymmetric |
|--|-----------|-----------|
| **Keys** | One shared key | Public + private key pair |
| **Speed** | Fast (~1000x faster) | Slow |
| **Use case** | Bulk data encryption | Key exchange, digital signatures |

**TLS handshake**: Asymmetric to exchange a symmetric session key, then symmetric for data transfer.

## Envelope Encryption (Standard Pattern)

1. Generate a Data Encryption Key (DEK)
2. Encrypt data with DEK (fast, AES-256)
3. Encrypt DEK with Key Encryption Key (KEK) stored in KMS
4. Store encrypted data + encrypted DEK together

**Why**: Only small DEKs are sent to KMS. Limits API calls and blast radius.

## Key Hierarchy & Rotation

Root Key (HSM, never leaves hardware) → KEK (encrypts data keys) → DEK (encrypts data)

- **Automatic rotation**: KMS generates new key version periodically
- **Key storage**: HSM (highest security), Managed KMS (high + convenient), Vault (flexible, self-managed)

## TLS in System Design

- **TLS termination at LB**: Offloads crypto from services, simplifies cert management
- **mTLS**: Both sides present certificates. Used in service mesh (Istio) for zero-trust.
- **Secrets**: Store in Secrets Manager/Vault, fetch at runtime. Never hardcode or commit to git.

## Interview Tip

Know envelope encryption — it's the standard pattern. Discuss TLS termination at the load balancer and mTLS for service-to-service. When storing sensitive data, mention encryption at rest (AES-256) and in transit (TLS 1.3) unprompted.
