<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# Operación y seguridad

## Cuentas y secretos

- Nunca publiques frases semilla, claves privadas, contraseñas, credenciales RPC, tokens de acceso, keystores ni respaldos sin cifrar.
- No guardes secretos en Git, tickets, logs, capturas, documentación pública o variables de un workflow público.
- Los archivos `.env` reales no pertenecen a este repositorio. Si se necesita una plantilla, usa exclusivamente valores de ejemplo no funcionales y documenta cada variable sin incluir una credencial real.
- Limita permisos del usuario de sistema, del directorio de datos y de los servicios.
- Mantén claves de sesión de validación separadas de claves de administración y de cuentas de usuario.

## RPC y red

- Para integraciones públicas, usa los endpoints publicados en [Arquitectura](architecture.md).
- Para tu propio nodo, conserva RPC de administración en `localhost` o una red privada. Publicar RPC requiere autenticación, límites de tasa, protección contra abuso y filtrado de métodos.
- Expón únicamente los puertos P2P necesarios para que el nodo participe en la red.
- Verifica nombre, génesis y runtime antes de firmar; DNS o TLS por sí solos no prueban que un RPC corresponda a RECCNETWORK.

## Operación de nodos

Mantén monitorización de sincronización, bloques finalizados, peers, espacio, recursos del proceso y estado del servicio. Realiza copias con un procedimiento compatible con el cliente, prueba que se puedan leer y ensaya la recuperación. Mantén un nodo activo durante una actualización planificada por vez, cuando la topología lo permita.

## Informar una vulnerabilidad

No publiques una vulnerabilidad acompañada de credenciales, datos personales o instrucciones para comprometer una cuenta. Usa un canal privado de contacto del equipo RECCNETWORK antes de divulgar detalles técnicos que puedan facilitar un ataque.

## Licencias

No elimines avisos de copyright/SPDX de código de terceros. La matriz en [LICENSING.md](../LICENSING.md) describe cómo distinguir código abierto permisivo, copyleft, material visible sin permiso de reutilización y código propietario.
