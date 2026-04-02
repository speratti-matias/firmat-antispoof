# Guía para Contribuidores

¡Bienvenido/a! Gracias por tu interés en contribuir al **Sistema Anti-Spoofing de Firmat**. Este proyecto es impulsado por la comunidad y cualquier contribución es valiosa.

## 🚀 Cómo Contribuir

### 1. Reportar Problemas
- Usa las [Issues de GitHub](https://github.com/tu-usuario/noestafas/issues) para reportar bugs
- Incluye detalles: pasos para reproducir, entorno, versión
- Para vulnerabilidades de seguridad, contacta directamente al maintainer

### 2. Sugerir Funcionalidades
- Abre una Issue con la etiqueta `enhancement`
- Describe el problema que resuelve y el impacto esperado
- Considera si beneficia a la comunidad de Firmat

### 3. Contribuir Código

#### Configuración del Entorno de Desarrollo
```bash
# Clona el repositorio
git clone https://github.com/tu-usuario/noestafas.git
cd noestafas

# Instala dependencias
cd backend && npm install
cd ../frontend && npm install

# Configura variables de entorno
cp backend/.env.example backend/.env
# Edita .env con tus claves API
```

#### Proceso de Contribución
1. **Fork** el repositorio
2. Crea una **branch** descriptiva: `git checkout -b feature/nueva-funcionalidad`
3. **Desarrolla** siguiendo las guías de estilo
4. **Testea** tus cambios: `npm test`
5. **Commitea** con mensajes claros: `git commit -m "feat: agregar validación de números"`
6. **Push** a tu fork: `git push origin feature/nueva-funcionalidad`
7. Abre un **Pull Request** con descripción detallada

### 4. Mejoras de Documentación
- Corrige errores tipográficos
- Agrega ejemplos de uso
- Traduce documentación al español
- Actualiza README con nuevas funcionalidades

## 📝 Estándares de Código

### JavaScript/Node.js
- Usa **ES6+** features
- **Async/await** sobre Promises/callbacks
- Nombres descriptivos en inglés
- Comentarios en español para lógica compleja
- Manejo de errores robusto

### Commits
Seguimos [Conventional Commits](https://conventionalcommits.org/):
```
feat: nueva funcionalidad
fix: corrección de bug
docs: cambios en documentación
style: cambios de formato
refactor: refactorización de código
test: agregar o modificar tests
chore: cambios en build/tools
```

### Pull Requests
- **Título claro** que describe el cambio
- **Descripción detallada** del problema y solución
- **Tests incluidos** si aplica
- **Documentación actualizada**
- **Checklist completado**:
  - [ ] Código probado localmente
  - [ ] Tests pasan
  - [ ] Documentación actualizada
  - [ ] Compatible con versiones anteriores

## 🧪 Testing

### Backend
```bash
cd backend
npm test                    # Ejecutar todos los tests
npm run test:watch         # Tests en modo watch
npm run test:coverage      # Cobertura de tests
```

### Frontend
```bash
cd frontend
npm test
npm run build              # Verificar build de producción
```

## 🐳 Docker

Para desarrollo consistente:
```bash
# Construir y ejecutar
docker-compose up --build

# Solo backend
docker-compose up backend

# Ejecutar tests en contenedor
docker-compose exec backend npm test
```

## 🔒 Seguridad

- **Nunca** commiteas claves API o datos sensibles
- Usa `.env` para configuración local
- Reporta vulnerabilidades de forma privada
- Sigue OWASP guidelines para desarrollo seguro

## 🌍 Comunidad

### Código de Conducta
- Sé respetuoso/a con todos los miembros
- Contribuciones son bienvenidas independientemente del nivel
- El proyecto prioriza la protección de adultos mayores
- Discusiones técnicas en español o inglés

### Canales de Comunicación
- **Issues**: Para bugs y features
- **Discussions**: Para preguntas generales
- **WhatsApp Community**: Para coordinación local

## 📋 Checklist para Nuevos Contribuidores

- [ ] Lee el README completo
- [ ] Configura el entorno de desarrollo
- [ ] Ejecuta los tests existentes
- [ ] Revisa las Issues abiertas
- [ ] Únete al grupo de WhatsApp de contribuidores

## 🙏 Reconocimientos

¡Gracias por ayudar a proteger a nuestra comunidad! Cada contribución, por pequeña que sea, hace una diferencia real en la vida de las personas mayores de Firmat.

---

**Mantainer**: Comunidad de Firmat
**Última actualización**: Abril 2026</content>
<parameter name="filePath">/Users/tute/Documents/noestafas/CONTRIBUTING.md