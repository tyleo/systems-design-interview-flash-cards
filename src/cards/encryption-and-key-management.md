# Encryption & Key Management

Protecting data confidentiality through encryption at rest and in transit, with proper key lifecycle management.

## Encryption at Rest vs In Transit

| | At Rest | In Transit |
|--|---------|-----------|
| **What** | Data stored on disk (DB, S3, files) | Data moving over network |
| **How** | AES-256 (symmetric) | TLS 1.3 (symmetric + asymmetric) |
| **Threat** | Stolen disks, unauthorized DB access | Eavesdropping, MITM attacks |
| **Managed by** | Storage service or application | Load balancer, API gateway, or application |

## Symmetric vs Asymmetric Encryption

| | Symmetric | Asymmetric |
|--|-----------|-----------|
| **Keys** | One shared key | Public + private key pair |
| **Speed** | Fast (~1000x faster) | Slow |
| **Use case** | Bulk data encryption | Key exchange, digital signatures |
| **Algorithms** | AES-256-GCM | RSA-2048, ECDSA, Ed25519 |

**TLS handshake**: Uses asymmetric encryption to exchange a symmetric session key, then symmetric for data transfer (combines security of asymmetric with speed of symmetric).

## Envelope Encryption (Standard Pattern)

Used by AWS KMS, Google Cloud KMS, Azure Key Vault.

```
1. Generate a Data Encryption Key (DEK)
2. Encrypt data with DEK (fast, AES-256)
3. Encrypt DEK with Key Encryption Key (KEK) stored in KMS
4. Store encrypted data + encrypted DEK together
5. Discard plaintext DEK

Decryption: KMS decrypts DEK → use DEK to decrypt data
```

**Why**: You never move large data to/from KMS. Only small DEKs are sent to KMS. Limits KMS API calls and blast radius.

## Key Management

### Key Hierarchy

```
Root Key (HSM, never leaves hardware)
  → Key Encryption Key (KEK, encrypts data keys)
    → Data Encryption Key (DEK, encrypts actual data)
```

### Key Rotation

| Strategy | How It Works | Use Case |
|----------|-------------|----------|
| **Automatic rotation** | KMS generates new key version periodically (e.g., annually) | Default for managed KMS |
| **Re-encryption** | Decrypt with old key, re-encrypt with new key | When old key may be compromised |
| **Dual-write** | Encrypt with both old and new key during transition | Zero-downtime rotation |

### Key Storage

| Option | Security | Convenience |
|--------|----------|-------------|
| **HSM** (Hardware Security Module) | Highest — keys never leave hardware | Low — expensive, limited throughput |
| **Managed KMS** (AWS KMS, GCP KMS) | High — FIPS 140-2 validated | High — API-based, auto-rotation |
| **Vault** (HashiCorp) | High — software-based, flexible | Medium — self-managed |
| **Environment variables** | Low — in memory, accessible to process | High — simple |

## TLS in System Design

```
Client → TLS → Load Balancer (TLS termination)
                    → Internal traffic: mTLS or plaintext in VPC
                        → Service A ↔ Service B (mTLS for zero-trust)
```

- **TLS termination at LB**: Offloads crypto from services, simplifies cert management
- **mTLS** (mutual TLS): Both client and server present certificates. Used in service mesh (Istio) for zero-trust.
- **Certificate management**: Use ACME (Let's Encrypt) or AWS ACM for auto-renewal

## Secrets Management

| Secret Type | Where to Store | How to Access |
|-------------|---------------|---------------|
| **API keys** | Secrets manager (Vault, AWS Secrets Manager) | Fetched at runtime, cached with TTL |
| **DB passwords** | Secrets manager | Injected via environment or sidecar |
| **Encryption keys** | KMS / HSM | API call per operation or cached DEK |
| **TLS certificates** | ACM, cert-manager | Auto-provisioned, auto-renewed |

**Never**: Hardcode secrets in source code, commit to git, log in plaintext, pass in URL parameters.

## Interview Tip

Know envelope encryption — it's the standard pattern. Discuss TLS termination at the load balancer and mTLS for service-to-service in zero-trust architectures. When designing any system that stores sensitive data, mention encryption at rest (AES-256) and in transit (TLS 1.3) unprompted. Key rotation should be automatic with managed KMS.
