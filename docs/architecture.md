# Architecture

apps/web
- dashboard
- devices
- packs
- mappings
- releases
- deployments
- logs
- monitoring

services/device-bridge
- REST /heartbeat
- REST /devices
- REST /ota/check
- WS /ws

services/device-runtime
- envoi heartbeat
- simulation états
