# 🚀 ObserveOps: Enterprise DevOps Observability & AI Intelligence Platform

![ObserveOps Banner](https://img.shields.io/badge/ObserveOps-Enterprise_Grade-8b5cf6?style=for-the-badge&logo=react)
![Version](https://img.shields.io/badge/version-v4.2.1-cyan?style=for-the-badge)
![Status](https://img.shields.io/badge/status-Live_Telemetry-emerald?style=for-the-badge)

ObserveOps is a highly advanced, AI-powered DevOps observability platform designed to monitor microservices, predict system degradation, simulate cyber-attacks, and provide intelligent incident resolution. Built with a stunning futuristic cyberpunk UI, it functions as a centralized Security Operations Center (SOC) and Observability Hub.

---

## 🌟 Key Features

### 🧠 1. AI-Powered Anomaly & Predictive Engine
- **Predictive Monitoring**: Analyzes moving averages and historical I/O to predict future system degradation (e.g., *Disk capacity will exceed 90% in 2.5 hours*).
- **AI Root Cause Analysis (RCA)**: Automatically correlates error logs across microservices and generates an AI summary with confidence scores to pinpoint exactly why an outage occurred.
- **Agentic Chatbot Assistant**: A persistent, context-aware chatbot capable of fetching system metrics, diagnosing latency spikes, and executing simulated remediation protocols.

### 🛡️ 2. CyberSecurity SOC & Threat Simulation
- **Global Threat Map**: Animated visualization of active cyber-attacks mapped to origin IP regions.
- **Attack Simulation Engine**: Execute live test payloads including Volumetric DDoS, Brute Force attacks, and SQL Injections directly from the dashboard.
- **Auto-Mitigation Alerts**: High-severity attacks instantly trigger platform-wide `CRITICAL` alert modals with accompanying auditory siren synthesis.

### 📊 3. Enterprise Telemetry & Telemetry
- **Live Hacker Terminal**: Stream raw Socket.IO logs directly to a web-based, color-coded CLI interface mimicking `tail -f /var/log/observeops/*`.
- **Cloud & CI/CD Tracking**: Monitor AWS EC2 region health, latency, and Github Actions deployment pipelines.
- **Universal Dashboard**: At-a-glance visualization of HTTP error rates, container status, and service health across the entire topology.

### ⚙️ 4. Advanced System Settings
- **Custom Rule Engine**: Construct custom trigger logic for alerts (e.g., `IF CPU > 85% FOR 5m THEN CRITICAL`).
- **Immutable Audit Log**: Track all administrator actions, configuration changes, and simulated system mitigations.
- **Prometheus Exporter**: Exposes a standard `/metrics` route for external scraping.

---

## 🛠️ Technology Stack

**Frontend Architecture:**
*   **Framework**: React 18 + Vite (TypeScript)
*   **Styling**: Tailwind CSS
*   **Animations**: Framer Motion
*   **Visualizations**: Recharts
*   **Icons**: Lucide React
*   **Real-time**: Socket.IO Client

**Backend Architecture:**
*   **Runtime**: Node.js + Express (TypeScript)
*   **Database**: MongoDB (Mongoose)
*   **Real-time Events**: Socket.IO
*   **Metrics**: Prometheus Exporter (`prom-client`)
*   **Auth**: JWT (JSON Web Tokens)

---

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   MongoDB Instance (Local or Atlas)

### 1. Start the Backend Server
```bash
cd backend
npm install
npm run dev
```
The backend will boot up on `http://localhost:4000` and establish the Socket.IO event emitter.

### 2. Start the Frontend Dashboard
```bash
cd frontend
npm install
npm run dev
```
The frontend will boot up on `http://localhost:5000`.

---

## 🎮 How to Demo (Viva Presentation Guide)

1. **Dashboard Overview**: Show the real-time metrics, dynamic charts, and the glowing **AI Predictive Engine** panel predicting future outages.
2. **Security SOC**: Navigate to the Security tab and click **Volumetric DDoS**. Watch the map light up and the `CRITICAL` alert siren trigger platform-wide.
3. **AI Chatbot**: Open the floating bot icon in the bottom right. Ask it *"What is the root cause of the error?"* and let it analyze the simulated attack.
4. **Live Terminal**: Open the Terminal tab and watch the raw telemetry data stream in real-time.
5. **Incidents Hub**: View a generated incident and point out the AI-generated Root Cause Analysis card.

---

*Designed and engineered for next-generation observability.*
