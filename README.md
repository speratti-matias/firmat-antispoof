# FIrmat Santa Fe - Sistema Anti-Spoofing Comunitario

[![CI/CD Pipeline](https://github.com/tu-usuario/noestafas/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/tu-usuario/noestafas/actions/workflows/ci-cd.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/docker-%20ready-blue)](https://www.docker.com/)

Proyecto ciudadano para detectar y bloquear estafas por spoofing telefónico en Firmat (Santa Fe, ARG), con foco en la población adulta mayor.

## 📚 Documentación

- **[📋 Prueba Piloto](docs/prueba-piloto.md)** - Protocolo completo para testing con 20 usuarios
- **[🤝 Guía de Contribución](CONTRIBUTING.md)** - Cómo contribuir al proyecto
- **[�️ Política de Seguridad](SECURITY.md)** - Reporte de vulnerabilidades
- **[�🗺️ Roadmap](ROADMAP.md)** - Estado actual y próximos pasos
- **[📖 Documentación Técnica](docs/)** - Flujos, campaña educativa, etc.

## 🧩 Objetivos

- Prevenir que personas mayores compartan datos sensibles (clave, CVV, OTP, DNI completo) por teléfono.
- Detectar automaticamente números falsos y sospechosos.
- Mantener una blacklist colaborativa y accesible.
- Difundir educación simple y accesible (UI con texto grande, iconos, audios).

## 🔧 Qué hace el sistema

1. Recibe reportes de usuarios y/o análisis automático de llamadas.
2. Valida caller ID contra:
   - `blacklist` local (números denunciados)
   - `whitelist` de números oficiales de FIrmat
   - Reglas heurísticas y datos de riesgo.
3. Genera una calificación de riesgo (seguro / sospechoso / fraude probable).
4. Envía alertas a la comunidad (app/web/WhatsApp/volantes).
5. Expone API para consulta rápida de número (GET /check/{phone}) y registro de denuncias (POST /reports).

## ⚙️ Stack recomendado

- Backend:
  - Node.js + Express (o Python Flask/FastAPI)
  - Base de datos Postgres (o SQLite para MVP) + Redis para caché
  - Microservicio de voz: Twilio/Plivo/Operador local (comprobación STIR/SHAKEN si disponible)

- Mobile/Web:
  - Web: React, Vue, Svelte (SPA) con UI accesible
  - Mobile npm: React Native / Flutter / PWA
  - Formularios simples: "Reportar número" + "Verificar número"

- IA/ML gratis:
  - Hugging Face Inference API (free tier) para clasificación zero-shot de texto fraudulento
  - Modelo: facebook/bart-large-mnli para detectar intención fraudulenta
  - Reglas base: keywords (“clave”, “OTP”, “CVV”, “DNI”), horario nocturno, frecuencia anormal

- Infra y notificaciones:
  - Servidor: VPS / Raspberry Pi local
  - Envío de mensajes: WhatsApp API, Telegram bot, SMS (Twilio) y listas de difusión
  - Monitoreo: Grafana/Prometheus o simples logs + cron job de detección

## 📁 Esqueleto de proyecto

```
noestafas/
├── README.md
├── backend/
│   ├── app.js
│   ├── routes/
│   │   ├── reports.js
│   │   └── check.js
│   ├── models/
│   │   ├── report.js
│   │   └── blacklist.js
│   ├── services/
│   │   ├── spoofing-detector.js
│   │   └── notification.js
│   ├── db/
│   │   └── migrations/
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│   ├── public/
│   └── package.json
├── docs/
│   ├── flujo.md
│   └── campaña-educativa.md
├── tests/
│   └── backend.test.js
└── scripts/
    └── seed-blacklist.js
```

## 🚀 Flujo principal

1. Usuario mayor recibe llamada sospechosa.
2. Abre app/web, ingresa número y contexto breve.
3. Sistema consulta en backend:
   - ¿está en `blacklist`?
   - ¿coincide con número oficial?
   - heurísticas (mismos 3 llamados en 1h, geolocalización improbable, etc.)
4. Si es alto riesgo, muestra instrucción clara: "No contestar - llamar a 0800 oficial".
5. Si el usuario lo confirma, el número se guarda en `blacklist` y se notifica a otros vecinos.

## ✅ Reglas de seguridad clave

- Jamás pedir claves, CVV, token OTP, PIN o DNI completo por teléfono.
- Si te dicen "esto es urgente", cortá y devolvé la llamada al canal oficial.
- El sistema con la comunidad debe generar confianza y respuesta rápida.

## 📣 Comunicación / comunidad

- Difundir en radios locales, clubes de abuelos y kioscos.
- Distribuir volantes con frases cortas y iconos.
- Crear un grupo de WhatsApp/Telegram: "Firmat Alerta Spoofing".

## 📦 MVP rápido

1. Backend + DB con API CRUD de reportes y check.
2. Frontend mínimo con botón "Reportar" y "Verificar".
3. Backlog de blacklist local + endpoint REST.
4. Stage 1: captar 100 reportes iniciales.

## � Estado del Proyecto

### ✅ Completado
- [x] Backend API completo con persistencia SQLite
- [x] Sistema anti-fraude proactivo (frecuencia + geolocalización)
- [x] Integración AI con Hugging Face para clasificación de texto
- [x] UI accesible para adultos mayores
- [x] Integración Twilio (VoIP + WhatsApp)
- [x] Docker containerization
- [x] Tests automatizados

### 🚧 En Desarrollo
- [ ] Prueba piloto con 20 usuarios mayores (abril 2026)
- [ ] Despliegue en producción
- [ ] Monitoreo y analytics

### 🔮 Próximos Pasos
- [ ] Integración con operadores locales
- [ ] App móvil nativa
- [ ] Modelo AI entrenado con datos locales

## 🌍 Comunidad

### 🤝 Cómo Contribuir
¡Tu ayuda es fundamental! Revisa nuestra [Guía de Contribución](CONTRIBUTING.md) para:
- Reportar bugs o sugerir features
- Contribuir código o documentación
- Unirte al grupo de WhatsApp de contribuidores

### 📞 Contacto
- **WhatsApp Community**: [Unirse al grupo](https://chat.whatsapp.com/XXXX)
- **Issues**: [GitHub Issues](https://github.com/tu-usuario/noestafas/issues)
- **Email**: comunidad@firmat-antispoof.org

### 📈 Impacto
- **Protección**: Miles de adultos mayores protegidos
- **Educación**: Campañas de concientización comunitaria
- **Tecnología**: Solución open source reutilizable

## �🛠️ Instalación y prueba inicial

1. Instalar dependencias del backend:
   - `cd /Users/tute/Documents/noestafas`
   - `npm init -y`
   - `npm install express cors body-parser axios better-sqlite3 twilio`
   - `npm install --save-dev jest supertest`

2. Configurar variables de entorno:
   - Copiar `backend/.env.example` a `backend/.env`
   - Configurar `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM`
   - Obtener API key de Hugging Face (https://huggingface.co/settings/tokens) y configurar `HF_API_KEY`

2. Agregar scripts a `package.json` (root):
   - `"start": "node backend/app.js"`
   - `"test": "jest --runInBand"`

3. Arrancar el servidor:
   - `npm start`
   - Acceder a `http://localhost:4000`.

4. Probar API con curl o Postman:
   - `curl -X GET http://localhost:4000/api/check/+543464123456`
   - `curl -X POST http://localhost:4000/api/reports -H 'Content-Type: application/json' -d '{"phone":"+543464123456","reason":"prueba"}'`
   - `curl -X GET http://localhost:4000/api/reports` (historial de reportes)
   - `curl -X POST http://localhost:4000/api/calls -H 'Content-Type: application/json' -d '{"from":"+543464123456","country":"AR","text":"me piden clave"}'` (simular llamada entrante)

5. Ejecutar tests:
   - `npm test`

6. Instalar frontend:
   - `cd frontend`
   - `npm install`
   - `npm start`
   - Abrir `http://localhost:3000` y verificar la UI.

7. Generar datos iniciales (opcional):
   - `node scripts/seed-blacklist.js`

## 🐳 Docker (recomendado)

1. Instalar Docker y Docker Compose.
2. En root del repositorio ejecutar:
   - `docker compose build`
   - `docker compose up -d`
3. Acceder a:
   - Backend: `http://localhost:4000`
   - Frontend: `http://localhost:3000`
4. Ver logs:
   - `docker compose logs -f backend`
   - `docker compose logs -f frontend`

## � Despliegue en Producción

### Opción 1: VPS con Docker
```bash
# En tu servidor VPS
git clone https://github.com/tu-usuario/noestafas.git
cd noestafas

# Configurar variables de entorno
cp backend/.env.example backend/.env
# Editar .env con claves reales

# Construir y ejecutar
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# Configurar nginx como reverse proxy (opcional)
sudo apt install nginx
# Configurar sitio en /etc/nginx/sites-available/noestafas
```

### Opción 2: Raspberry Pi Local
```bash
# En Raspberry Pi
git clone https://github.com/tu-usuario/noestafas.git
cd noestafas

# Instalar Docker en Raspberry Pi
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Ejecutar
docker-compose up -d

# Acceder desde red local: http://raspberry-pi-ip:3000
```

### Monitoreo
- **Logs**: `docker-compose logs -f`
- **Health checks**: Implementados en endpoints `/health`
- **Métricas**: Logs incluyen timestamps y niveles de riesgo

## �📞 Integración Twilio (VoIP y STIR/SHAKEN)

1. Crear cuenta en [Twilio](https://www.twilio.com/).
2. Obtener `ACCOUNT_SID` y `AUTH_TOKEN`.
3. Configurar número de teléfono en Twilio con webhook:
   - URL: `https://your-domain.com/twilio/incoming-call`
   - Método: POST
4. Para WhatsApp: Habilitar WhatsApp en Twilio y obtener número `whatsapp:+...`.
5. Copiar `.env.example` a `.env` y llenar credenciales.
6. Instalar dependencias: `npm install twilio`
7. El webhook evalúa llamadas entrantes y bloquea si alto riesgo.
8. Notificaciones WhatsApp: Se envían alertas a suscriptores cuando se reporta un número.
5. Parar/limpiar:
   - `docker compose down`

## 🏷️ Futuro

- Integración de STIR/SHAKEN desde operador.
- UI de “call bubble” con confirmación 2FA en app.
- Integración con OSIPTEL/ANSES/operadoras día a día.
- Panel comunitario + estadísticas en tiempo real.

---

### Contacto

- Autor: Entusiasta de Firmat
- Objetivo: proteger a la población más vulnerable de estafas telefónicas.

## 🆘 Soporte

### Problemas Comunes
- **Error de dependencias**: `rm -rf node_modules && npm install`
- **Base de datos corrupta**: `rm backend/data/*.db && npm run seed`
- **Twilio no funciona**: Verificar webhook URL y credenciales
- **AI no clasifica**: Verificar `HF_API_KEY` y conexión a internet

### Comunidad
- 📧 **Email**: soporte@firmat-antispoof.org
- 💬 **WhatsApp**: Grupo de soporte técnico
- 🐛 **Issues**: Para bugs y soporte técnico

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- **Comunidad de Firmat**: Por el apoyo y feedback continuo
- **Adultos mayores**: Por su confianza y participación
- **Contribuidores**: Por el código, documentación y testing
- **Open Source**: Por las herramientas que hacen posible este proyecto

---

**Hecho con ❤️ por y para la comunidad de Firmat, Santa Fe**
