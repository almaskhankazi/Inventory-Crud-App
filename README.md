# Inventory Management CRUD App

## Project Overview

This project is a DevOps-based Inventory Management CRUD application built using Node.js, Express.js, PostgreSQL, Docker, Docker Compose, Kubernetes, Minikube, and k6.

The application allows users to create, read, update, and delete inventory items through a web interface while demonstrating containerization, orchestration, load testing, observability, and fault tolerance.

---

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Docker
- Docker Compose
- Kubernetes
- Minikube
- k6 Load Testing

---

## Application Features

- Add inventory item
- View inventory items
- Update inventory item
- Delete inventory item
- Delete all inventory items
- Health check endpoint
- Persistent database storage in Kubernetes
- Kubernetes self-healing demonstration
- Load testing using k6

---

## API Endpoints

| Method | Endpoint | Description |
|---------|------------|-------------|
| GET | `/` | Opens web interface |
| GET | `/health` | Checks application and database health |
| GET | `/items` | Retrieves all inventory items |
| GET | `/items/:id` | Retrieves a single inventory item |
| POST | `/items` | Creates a new inventory item |
| PUT | `/items/:id` | Updates an inventory item |
| DELETE | `/items/:id` | Deletes a specific inventory item |
| DELETE | `/items` | Deletes all inventory items |

---

# Deliverable 1: Containerization and Setup

## Run with Docker Compose

Build and start containers:

docker compose up --build

## Verify running containers:
docker ps

## Access application:
http://localhost:3000

# Deliverable 2: Kubernetes Deployment

## Start Minikube
minikube start

## Deploy Kubernetes manifests:
kubectl apply -f k8s/

## Verify deployment:
kubectl get pods
kubectl get svc
kubectl get pvc
kubectl get deployments

## Access application:
minikube service inventory-app

# Load Testing

## Run required 500 virtual users test:

k6 run load-testing/k6-test-500VUs.js

## Run stable 10 virtual users test:

k6 run load-testing/k6-test-10VUs.js

# Project Structure
Inventory-Crud-App/
├── app/
│   ├── public/
│   │   └── index.html
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── k8s/
│   ├── app-deployment.yaml
│   ├── app-service.yaml
│   ├── postgres-deployment.yaml
│   ├── postgres-service.yaml
│   └── postgres-pvc.yaml
│
├── load-testing/
│   ├── k6-test-500VUs.js
│   ├── k6-test-10VUs.js
│
├── docker-compose.yaml
└── README.md