# Política de Seguridad

## 🔒 Reporte de Vulnerabilidades

Si encuentras una vulnerabilidad de seguridad en este proyecto, por favor repórtala de forma responsable.

### 🚨 No publiques vulnerabilidades en Issues públicas

**Contacta directamente a los maintainers:**
- Email: seguridad@firmat-antispoof.org
- WhatsApp: +54 9 XXX XXX XXX (solo para vulnerabilidades críticas)

### 📋 Qué incluir en el reporte
- Descripción detallada de la vulnerabilidad
- Pasos para reproducirla
- Impacto potencial
- Sugerencias de mitigación (opcional)

### ⏱️ Proceso de respuesta
1. **Confirmación**: Recibirás confirmación en 24-48 horas
2. **Investigación**: Analizaremos la vulnerabilidad
3. **Parche**: Desarrollaremos y probaremos la corrección
4. **Divulgación**: Comunicaremos cuando sea seguro

### 🎯 Tipos de vulnerabilidades
- Exposición de datos sensibles
- Acceso no autorizado a APIs
- Manipulación de blacklist
- Ataques de inyección
- Problemas de privacidad

## 🛡️ Medidas de Seguridad Implementadas

### Backend
- Validación de entrada en todos los endpoints
- Sanitización de datos telefónicos
- Rate limiting en APIs públicas
- Logs de seguridad sin datos sensibles
- Variables de entorno para credenciales

### Base de Datos
- SQLite con permisos restrictivos
- Encriptación de datos sensibles (planeado)
- Backups automáticos
- Auditoría de cambios

### Infraestructura
- Contenedores Docker seguros
- Imágenes actualizadas regularmente
- Secrets management
- Monitoreo de logs

### Usuario
- Autenticación opcional (no requerida para uso básico)
- Datos anonimizados en reportes
- Consentimiento explícito para participación

## 🔧 Mejores Prácticas para Contribuidores

### Código Seguro
- Usa bibliotecas actualizadas
- Implementa validación de entrada
- Evita hardcodear secrets
- Revisa dependencias con `npm audit`

### Testing
- Tests de seguridad incluidos
- Validación de edge cases
- Pruebas de inyección

### Deployment
- CI/CD con escaneo de vulnerabilidades
- Secrets separados del código
- Rollback plan definido

## 📞 Contacto de Seguridad

**Maintainers de Seguridad:**
- [Nombre del maintainer]
- Email: seguridad@firmat-antispoof.org

**Tiempo de respuesta garantizado:** 48 horas para vulnerabilidades críticas.

---

*Esta política se actualiza regularmente. Última revisión: Abril 2026*</content>
<parameter name="filePath">/Users/tute/Documents/noestafas/SECURITY.md