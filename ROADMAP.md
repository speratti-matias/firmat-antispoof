# Roadmap - FIrmat Santa Fe Anti-Spoofing

## Estado actual (completo)

- [x] Repositorio inicial y README conceptual.
- [x] Backend Express con rutas REST:
  - `POST /api/reports` (registrar número sospechoso)
  - `GET /api/check/:phone` (verificar estado de número)
- [x] Almacenamiento persistente SQLite con tabla `blacklist`.
- [x] Logica de CRUD en `blacklist_sqlite` (addNumber/getNumber/listAll).
- [x] Detección heurística básica (`spoofing-detector`): keywords, país, blacklist.
- [x] Frontend React simple de verificación con `App.js`.
- [x] Tests con Jest + Supertest en `tests/backend.test.js`.
- [x] Dockerización:
  - `backend/Dockerfile`
  - `frontend/Dockerfile`
  - `docker-compose.yml`
  - `.dockerignore`
- [x] Documentación de instalación, pruebas y docker en `README.md`.
- [x] Sistema anti-fraude proactivo: tabla `call_logs` para frecuencia, reglas de geolocalización y frecuencia en `spoofing-detector`.
- [x] Detección AI escalable: integración con Hugging Face para clasificación zero-shot de texto fraudulento.
- [x] Detección AI escalable: integración con Hugging Face para clasificación zero-shot de texto fraudulento.

## Próximos pasos (en curso inmediato)

1. [x] Persistencia adicional:
   - tabla `reports` en DB para auditoría de todos los reportes.
   - endpoint `GET /api/reports` con filtros (fecha, número, status).
2. [x] Integración real de proveedor STIR/SHAKEN (o proveedor VoIP)
   - enrutar y validar firma de llamadas en tiempo real.
   - Implementado con Twilio: webhook para llamadas entrantes, evaluación de riesgo y bloqueo automático.
3. [x] UX adulto mayor:
   - UI de botones grandes y texto de alto contraste.
   - modo audio de lectura de alertas.
   - flujo “¿Esperaste esta llamada?” + confirmación sencilla.
4. [x] Mecanismo de notificación:
   - Slack/Telegram/WhatsApp para alertas de nuevos números.
   - notificaciones push en app PWA.
   - Implementado WhatsApp via Twilio: alertas automáticas al reportar o detectar números sospechosos.
5. [x] Sistema anti-fraude proactivo:
   - ingestión de llamadas entrantes (proveedor)
   -  reglas de frecuencia y geolocalización.
6. [x] Detección AI escalable:
   - plug-in HF/OpenAI para clasificar texto con modelo.
   - entrenamiento local (spaCy/fastText) con datos de la comunidad.
7. [ ] Prueba en Firmat con 20 usuarios mayores.

## Etapa piloto (futuro cercano)

- [x] Documentación completa de prueba piloto (protocolo, métricas, timeline)
- [ ] Prueba en Firmat con 20 usuarios mayores.
- [ ] Recolección diaria de datos (reportes y eventos de llamadas).
- [ ] Ajuste de umbrales de riesgo y reglas basadas en analítica.
- [ ] Panel de control con KPI: llamadas analizadas, números bloqueados, reportes.

## Escalado y gobernanza comunitaria

- [ ] Definir proceso comunitario de descarga de blacklist (volantes y agenda local).
- [ ] Clave de abogados/ISP para reporte a OSIPTEL / ANSES.
- [ ] APIs para compartir blacklist con otras localidades de Santa Fe.

## Mantenimiento y políticas

- [ ] Documentar procedimientos de seguridad y privacidad (GDPR/Arg) en `docs/privacy.md`.
- [ ] Automatizar backups de DB y rotación de logs.
- [ ] Añadir monitoreo y alertas (Prometheus/Grafana o Sentry).