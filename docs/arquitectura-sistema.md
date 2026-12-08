# Arquitectura del sistema – Conexión IoT

Muestra los nodos físicos y de infraestructura, y cómo se comunican entre sí.

```mermaid
flowchart TD
    A["ESP32 / Simulador<br/>Sensores: temperatura, humedad, nivel de agua<br/>Envía JSON por WiFi cada 10 s"]

    subgraph CF["CLOUDFLARE"]
        B["Cloudflare Tunnel<br/>Acceso público al backend local"]
        C["Cloudflare Pages<br/>Hosting del frontend"]
    end

    subgraph LOCAL["COMPUTADOR LOCAL"]
        D["Backend · Node.js + Express + Socket.IO<br/>Puerto 3000"]

        subgraph DOCKER["Docker"]
            E[("MongoDB<br/>Historial permanente")]
            F[("Redis<br/>Última lectura, últimas 10, contadores<br/>Caché de promedios TTL 60 s<br/>Pub/Sub")]
        end
    end

    I["Navegador del usuario<br/>Dashboard React + Vite"]

    A -->|"POST /sensor-data"| B
    B -->|"Reenvío HTTP"| D

    D -->|"Guarda lecturas y calcula promedios"| E
    D -->|"Caché, historial y Pub/Sub"| F

    C -->|"Entrega la aplicación"| I
    I <-->|"HTTP: latest, history<br/>WebSocket: new-reading"| B
    B <-->|"Reenvío HTTP y WebSocket"| D
```