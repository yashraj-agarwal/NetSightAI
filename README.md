# NetSight AI

NetSight AI is a distributed NOC/SOC platform for monitoring network health, detecting anomalies, analyzing topology impact, and assisting engineers with AI-powered troubleshooting.

## Engineering Highlights

• **Event-driven telemetry ingestion** using Redis to decouple agents from processing.
• **Real-time dashboard updates** via FastAPI WebSockets.
• **Statistical network anomaly detection** identifying latency spikes and packet loss.
• **Graph-based network impact analysis** using BFS to calculate the blast radius of degraded devices.
• **Context-grounded AI troubleshooting** using local Ollama (Llama 3.1) informed by real PostgreSQL state.
• **PostgreSQL-backed** telemetry and incident data.
• **Dockerized** local development environment (Redis/Postgres).
• **Automated tests** and synthetic load benchmarking.

## Architecture

Because this project is designed to run locally without access to enterprise network infrastructure, monitoring agents generate realistic telemetry while using the exact same ingestion and processing pipeline that would consume real device telemetry.

```text
                     ┌──────────────────┐
                     │   React NOC/SOC  │
                     └────────┬─────────┘
                              │
                       REST / WebSocket
                              │
                     ┌────────▼─────────┐
                     │     FastAPI      │
                     └──────┬─────┬─────┘
                            │     │
                    ┌───────┘     └──────────┐
                    ▼                        ▼
               PostgreSQL                Ollama
                    ▲
                    │
              Telemetry Worker (Anomaly Detection)
                    ▲
                    │
                  Redis
                    ▲
                    │
             Monitoring Agents (Telemetry Generators)
```

## Engineering Decisions

*   **Why Redis?** The telemetry workload for this project requires fast, decoupled event distribution. Redis Pub/Sub handles this efficiently without the operational overhead and heavy footprint of Kafka.
*   **Why WebSockets?** Network dashboards require low-latency, real-time updates. WebSockets push telemetry and incident alerts to the UI immediately, avoiding the latency and overhead of HTTP polling.
*   **Why Graph Traversal?** Network topology is inherently a graph. When a core device fails, using Breadth-First Search (BFS) allows the backend to efficiently calculate the downstream "blast radius" and highlight affected devices.
*   **Why Local LLM (Ollama)?** Network incident data often contains sensitive IP addresses and topology configurations. Using a local Llama 3.1 model ensures data privacy while providing intelligent, context-aware troubleshooting recommendations based on actual observed metrics.
*   **Failure Handling:** Telemetry processors wrap DB inserts and anomaly evaluations in try/except blocks, ensuring that malformed packets or transient DB disconnects don't crash the ingestion pipeline.

## Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- Docker Desktop
- [Ollama](https://ollama.com/)

### 1. Setup Local AI (Ollama)
Ensure Ollama is installed and pull the required model:
```bash
ollama run llama3.1
```
*(Leave Ollama running in the background).*

### 2. Install Dependencies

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

### 3. Testing and Load Benchmarking

Run the core tests (Anomaly Detection & BFS):
```powershell
pytest backend/tests/
```

Test telemetry scalability:
```powershell
python backend/load_test.py --devices 500 --duration 10
```

### 4. Run the Application
Use the provided script to start the PostgreSQL/Redis docker containers, the telemetry agents, processors, FastAPI, and Vite frontend.

```powershell
.\start_vscode.ps1  # Or .\start.ps1 in standard terminal
```

### 5. Access the Dashboard
- **Frontend App:** http://localhost:5173
- **FastAPI Docs:** http://localhost:8000/docs
