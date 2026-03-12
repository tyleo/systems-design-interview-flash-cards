# Kubernetes (K8s)

Container orchestration platform that automates deployment, scaling, and management of containerized applications.

## Core Concepts

| Concept | What It Is |
|---------|-----------|
| **Pod** | Smallest deployable unit — one or more containers sharing network/storage |
| **Service** | Stable network endpoint that routes to a set of pods |
| **Deployment** | Declares desired state (image, replicas, resources). K8s ensures reality matches. |
| **Namespace** | Logical isolation within a cluster (e.g., `prod`, `staging`) |

## Architecture

- **API Server**: All communication goes through it (kubectl, controllers, kubelets)
- **etcd**: Raft-based key-value store — single source of truth for cluster state
- **Scheduler**: Assigns pods to nodes based on resources, affinity, taints
- **kubelet**: Agent on each node — ensures pods are running as declared

## Networking

| Type | What It Does |
|------|-------------|
| **ClusterIP** | Internal-only service IP (default) |
| **NodePort** | Exposes service on each node's IP at a static port |
| **LoadBalancer** | Provisions cloud LB (ALB/NLB) pointing to service |
| **Ingress** | HTTP/HTTPS routing rules (path/host-based) → maps to services |

## Scaling

| Type | Trigger |
|------|---------|
| **HPA** (Horizontal Pod Autoscaler) | CPU, memory, custom metrics → add/remove pods |
| **VPA** (Vertical Pod Autoscaler) | Historical usage → resize pod CPU/memory |
| **Cluster Autoscaler** | Pending unschedulable pods → add/remove nodes |
| **KEDA** | Queue depth, HTTP requests, cron → event-driven scaling |

## Resources & Deployment

- **Requests**: Guaranteed minimum (scheduler uses for placement). **Limits**: Hard cap (OOMKill if exceeded).
- **Rolling update** (default): Replace pods incrementally. **Canary**: Route small % to new version.
- **Health probes**: Liveness (restart on fail), Readiness (remove from service), Startup (delay other probes)

## Interview Tip

Know pods, services, deployments, and the control plane conceptually. Discuss HPA for auto-scaling and rolling deployments for zero-downtime updates. Mention Ingress for HTTP routing and service mesh (Istio) for mTLS and observability.
