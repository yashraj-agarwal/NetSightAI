# NetSight AI – Enterprise Network Operations Center (NOC) & Security Center (SOC)

NetSight AI is a production-quality, enterprise-grade network monitoring platform that automatically discovers devices, monitors network health, analyzes latency and packet loss, visualizes topology, detects anomalies, and provides AI-powered troubleshooting recommendations.

The UI has been entirely redesigned to mimic the dense, dark-mode, high-information command centers used by network engineers (e.g., Cisco DNA Center, Datadog, Splunk).

## Key Features
- **Distributed Architecture:** Redis message broker, telemetry processing service, and decoupled monitoring agents.
- **Dark Mode Command Center:** Beautiful 12-column Grid UI utilizing Tailwind CSS, React Force Graph 2D, Recharts, and Framer Motion microinteractions.
- **Interactive Network Topology:** Force-directed graph visualizing core routers, distribution switches, and end clients with animated packet flow.
- **Security Operations Center (SOC):** Threat timelines, target port analytics, and live incident monitoring.
- **Packet Analysis Engine:** Deep packet inspection emulation with protocol distribution charts and risk tracking.
- **War Room Simulation:** Inject dynamic network anomalies (DDoS, latency spikes) and adjust network scale directly from the UI.
- **AI Copilot Integration:** Floating AI assistant running locally via Ollama (Llama 3.1) capable of analyzing incident logs and providing remediation steps.

## Technologies
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts, React-Force-Graph, Framer Motion, Lucide Icons.
- **Backend:** Python, FastAPI, WebSockets, SQLAlchemy, Alembic.
- **Database & Broker:** PostgreSQL, Redis.
- **AI Layer:** Local LLM integration (Ollama HTTP API).
- **Deployment:** Docker, Docker Compose (for DB & Redis).

## Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- Docker Desktop (must be running)
- [Ollama](https://ollama.com/) (installed locally for AI features)

### 1. Setup Local AI (Ollama)
Ensure Ollama is installed and pull the required model:
```bash
ollama run llama3.1
```
*(Leave Ollama running in the background).*

### 2. Install Dependencies
Run the installation scripts for both backend and frontend.

**Backend:**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

**Frontend:**
```powershell
cd frontend
npm install
```

### 3. Run the Application
We provide PowerShell scripts to launch the required databases, the Python backend, the telemetry processor, and the Vite frontend all at once.

**If using VS Code:**
Use the integrated startup script which utilizes `concurrently` to run everything in one terminal pane without spawning external popups:
```powershell
.\start_vscode.ps1
```

**If using a standard Windows Terminal:**
```powershell
.\start.ps1
```

### 4. Access the Dashboard
Once the services are running, open your browser and navigate to:
- **Frontend App:** http://localhost:5173
- **FastAPI Docs:** http://localhost:8000/docs
