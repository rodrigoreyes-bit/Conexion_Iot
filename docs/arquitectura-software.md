# Arquitectura del software – Conexión IoT

Muestra la organización interna del código: capas, módulos y dependencias entre archivos.

```mermaid
flowchart TB
    subgraph BACK["BACKEND - Node.js + Express"]
        A["server.js / app.js<br/>Inicio y configuración"]
        B["routes + controllers<br/>Endpoints y respuestas HTTP"]
        C["services/sensorService.js<br/>Validación, alertas y lógica de negocio"]

        subgraph DATA["Acceso a datos"]
            D["readingRepository + models<br/>MongoDB (Mongoose)"]
            E["cacheRepository<br/>Redis: caché, historial, contadores, Pub/Sub"]
        end

        F["realtime/socket.js<br/>Socket.IO + suscripción Redis"]
        G["config/<br/>env, mongo, redis"]

        A --> B
        B --> C
        C --> D
        C --> E
        A --> F
        F -->|"Canal sensor:new-reading"| E
        G -.->|"Configuración"| A
        G -.-> D
        G -.-> E
    end

    subgraph FRONT["FRONTEND - React + Vite"]
        H["App.jsx<br/>Estado y eventos en tiempo real"]
        I["services/api.js<br/>HTTP (fetch) y Socket.IO"]
        J["Componentes<br/>SensorCard · HistoryTable · AlertList<br/>RealtimeChart · HourlyAverage"]

        H --> I
        H -->|"latest, history<br/>(props)"| J
    end

    I -->|"HTTP"| B
    I <-->|"WebSocket"| F
```