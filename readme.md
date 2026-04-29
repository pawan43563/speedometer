# Speedometer Assignment - Detailed Submission Notes

This document is a reviewer-friendly summary of the implementation, decisions, and operational strategy for the assignment.

## 1) Assignment Statement Coverage

### Required use case
- Time-series speed data recorded every 1 second.
- Data stored in DB.
- UI speedometer updates in real time as sensor data is inserted.

### Current implementation mapping
- **Ingestion interval:** simulator publishes events every `SIMULATION_INTERVAL_MS` (default `1000` ms).
- **Storage:** backend persists telemetry to PostgreSQL table `speed_readings`.
- **Realtime UI:** backend emits `speed-update` via Socket.IO after insert; React updates gauge and history.

### Stack compliance
- **Backend:** Node.js + TypeScript + Express
- **Database:** PostgreSQL
- **Frontend:** React + TypeScript
- **Containerization:** Docker Compose

## 2) Architecture

![Architecture](architecture.png)

## 3) Data and Event Flow

1. Simulator publishes payload:
   - `{"speed": number, "timestamp": ISO string, device_id: FK}`
2. Backend subscribes to MQTT topic and validates payload schema.
3. Valid reading is inserted into PostgreSQL.
4. Persisted reading is broadcast to clients on Socket.IO event `speed-update`.
5. React UI updates:
   - speed gauge value
   - last 10 readings table

## 4) Repository Structure

```text
speedometer/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── mqtt/
│       ├── repositories/
│       ├── services/
│       ├── sockets/
│       └── types/
├── frontend/
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       └── types/
├── simulator/
├── mosquitto/
├── docker-compose.yml
├── .env
└── readme.md
```

## 5) Runtime Environment Variables

Rename .env.example in root directory to .env and add the value for 
POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_DB=
POSTGRES_PORT=
DATABASE_URL=

### Compose-level overrides
- `POSTGRES_HOST_PORT` (default `5433`)
- `SIMULATION_INTERVAL_MS` (default `1000`)

## 6) Non-Functional Considerations

- Payload validation prevents malformed telemetry persistence.
- Repository/service/controller separation keeps code maintainable.
- Health endpoint available for runtime checks.
- Real-time updates use websocket transport for low latency.

## 7) Challenges and Opportunity Framing

### Challenges addressed
- **Realtime + persistence consistency:** event emit is tied to successful insert path.
- **Operational portability:** Docker-first architecture avoids local dependency setup friction.

### Opportunities for next iteration
- Add tests for ingestion -> persistence -> websocket flow.
- Add reconnect/backoff visibility for MQTT and socket states.
- Add historical query filters (time window, pagination).

## 8) How to Run

### Standard
```bash
docker compose up --build
```

### If Postgres host port conflicts
```bash
POSTGRES_HOST_PORT=55432 docker compose up --build
```
