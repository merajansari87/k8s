# Node.js on Kubernetes with Kind

This repo demonstrates how to run a **multi-node Kubernetes cluster locally** using Kind and deploy a simple Node.js app with permanent NodePort mapping.

## Steps

1. **Create the Kind cluster:**

```bash
kind create cluster --name multi-node-cluster --config kind-config.yaml
kind get nodes
