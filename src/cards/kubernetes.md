# Kubernetes (K8s)

Container orchestration platform that automates deployment, scaling, and management of containerized applications.

## Core Concepts

| Concept | What It Is |
|---------|-----------|
| **Pod** | Smallest deployable unit — one or more containers sharing network/storage |
| **Service** | Stable network endpoint that routes to a set of pods (load balances across them) |
| **Deployment** | Declares desired state (image, replicas, resources). K8s ensures reality matches. |
| **ReplicaSet** | Ensures N pod replicas are running (managed by Deployment) |
| **Namespace** | Logical isolation within a cluster (e.g., `prod`, `staging`) |
| **Node** | Physical or virtual machine running pods |

## Architecture

```
Control Plane                          Worker Nodes
┌──────────────────────┐              ┌──────────────────┐
│  API Server          │              │  kubelet          │
│  etcd (Raft-based)   │   ────→      │  kube-proxy       │
│  Scheduler           │              │  Container Runtime│
│  Controller Manager  │              │  [Pod] [Pod] [Pod]│
└──────────────────────┘              └──────────────────┘
```

- **API Server**: All communication goes through it (kubectl, controllers, kubelets)
- **etcd**: Distributed key-value store (Raft consensus) — single source of truth for cluster state
- **Scheduler**: Assigns pods to nodes based on resource requests, affinity, taints
- **kubelet**: Agent on each node — ensures pods are running as declared

## Networking

| Concept | What It Does |
|---------|-------------|
| **ClusterIP** | Internal-only service IP (default) |
| **NodePort** | Exposes service on each node's IP at a static port |
| **LoadBalancer** | Provisions cloud LB (ALB/NLB) pointing to service |
| **Ingress** | HTTP/HTTPS routing rules (path/host-based) → maps to services |

**Key rule**: Every pod gets its own IP. Pods can communicate directly across nodes without NAT.

## Scaling

| Type | How It Works | Trigger |
|------|-------------|---------|
| **HPA** (Horizontal Pod Autoscaler) | Add/remove pod replicas | CPU, memory, custom metrics |
| **VPA** (Vertical Pod Autoscaler) | Resize pod CPU/memory | Historical usage patterns |
| **Cluster Autoscaler** | Add/remove nodes | Pending pods that can't be scheduled |
| **KEDA** | Event-driven scaling | Queue depth, HTTP requests, cron |

## Resource Management

```yaml
resources:
  requests:          # Guaranteed minimum — scheduler uses this for placement
    cpu: "500m"      # 0.5 CPU cores
    memory: "256Mi"
  limits:            # Hard cap — container killed (OOMKill) if exceeded
    cpu: "1000m"
    memory: "512Mi"
```

- **Requests**: What the scheduler reserves. Under-requesting = noisy neighbors. Over-requesting = waste.
- **Limits**: Container is throttled (CPU) or killed (memory) if exceeded.
- **QoS classes**: Guaranteed (requests=limits), Burstable (requests<limits), BestEffort (no requests/limits)

## Deployment Strategies

| Strategy | How It Works | Risk |
|----------|-------------|------|
| **Rolling update** (default) | Replace pods incrementally | Slow rollout, two versions briefly coexist |
| **Blue-Green** | Deploy new version alongside, switch traffic | Requires 2x resources |
| **Canary** | Route small % to new version, increase gradually | Requires traffic splitting (Istio, Argo) |

## Health Checks

| Probe | Purpose | On Failure |
|-------|---------|-----------|
| **Liveness** | Is the container alive? | Restart container |
| **Readiness** | Can it serve traffic? | Remove from service endpoints |
| **Startup** | Has it finished initializing? | Delay liveness/readiness checks |

## Service Mesh (Istio/Envoy)

Sidecar proxy injected into each pod — handles:
- **mTLS**: Automatic encryption between services
- **Traffic management**: Canary routing, retries, circuit breaking
- **Observability**: Distributed tracing, metrics without code changes

## K8s vs AWS ECS/Fargate

| | Kubernetes | ECS/Fargate |
|--|-----------|-------------|
| **Complexity** | High — powerful but steep learning curve | Low — managed, less to configure |
| **Portability** | Multi-cloud, on-prem | AWS only |
| **Ecosystem** | Massive (Helm, Argo, Istio, Prometheus) | AWS-integrated (CloudWatch, ALB) |
| **When to use** | Multi-cloud, complex networking, team has K8s expertise | AWS-native, simpler workloads, small team |

## Interview Tip

Know pods, services, deployments, and the control plane at a conceptual level. Discuss HPA for auto-scaling and rolling deployments for zero-downtime updates. Mention Ingress for HTTP routing and service mesh (Istio) for mTLS and observability. You don't need to be a K8s operator — just understand how it fits into a system architecture as the compute orchestration layer.
