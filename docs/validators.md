<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# Participar como validador

Esta guía resume los requisitos operativos para participar en la seguridad de RECCNETWORK. El runtime público comprobado informó `specVersion 109`; lee sus metadatos actuales antes de vincular saldo o registrar claves.

## Requisitos

- Un nodo RECCNETWORK compatible con el runtime activo y el chain spec oficial de la red.
- Una máquina dedicada a la operación del nodo, almacenamiento SSD con espacio para el modo de estado elegido, memoria suficiente para mantener el proceso estable y monitorización de disco, CPU, sincronización y peers.
- Conectividad estable y un puerto P2P alcanzable. Mantén RPC administrativo limitado a `localhost` o una red privada protegida.
- Una cuenta controlada por el operador con RTS suficiente para la cantidad mínima que exija el runtime y para pagar comisiones. El mínimo se consulta en la cadena y puede cambiar.
- Claves de sesión compatibles con el runtime activo. La clave de sesión y la cuenta de staking son funciones distintas; protege el almacenamiento de claves y limita quién puede acceder al host.
- Disponibilidad sostenida para mantener el nodo sincronizado, producir bloques cuando le corresponda y participar en finalización.

## Flujo general

1. Descarga el binario y chain spec oficiales desde una publicación autorizada de RECCNETWORK. Verifica los hashes publicados antes de instalar.
2. Sincroniza el nodo y comprueba que informa `RECCNETWORK`, el runtime activo y el mismo génesis que los RPC públicos.
3. Genera o importa las claves de sesión usando el procedimiento seguro del cliente oficial. No pongas seeds o frases semilla en comandos, variables de entorno, tickets, repositorios ni capturas.
4. Desde RECC Wallet, vincula RTS con la llamada de staking correspondiente y registra la intención de validar con las claves de sesión requeridas por el runtime.
5. Comprueba la inclusión y finalización de las llamadas. La elección del validador depende del mecanismo y los parámetros on-chain; registrar la intención no garantiza elección inmediata.
6. Supervisa sincronización, peers, producción de bloques, finalización, espacio de disco y cambios de runtime. Mantén un procedimiento de actualización y recuperación probado.

Las llamadas concretas, el mínimo de vinculación, la comisión permitida, los periodos de desbloqueo y el sistema de elección se obtienen del runtime activo. No uses cifras de una guía antigua para preparar una operación actual. La incorporación, elección y permanencia deben seguir las reglas del protocolo y la configuración efectiva del runtime. No se garantiza elección por el solo hecho de registrar un nodo o una cuenta.

## Operación segura

- Conserva copias cifradas y separadas de los materiales de recuperación. No guardes las claves de sesión en GitHub.
- No compartas la cuenta de firma con el proceso del nodo si no es necesario para la operación.
- Mantén abiertas solo las conexiones necesarias: P2P para la red y RPC de administración restringido.
- Antes de una actualización, verifica la versión, el hash del artefacto y la compatibilidad con el runtime que está activo.
- Si un nodo se queda atrás o deja de finalizar, revisa su estado y logs antes de volver a registrar claves o restaurar datos.

Para ejecutar un proceso de nodo, consulta [Instalar y operar un nodo](run-node.md). Esta documentación no publica cuentas de validadores ni claves operativas.
