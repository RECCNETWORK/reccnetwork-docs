<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# Instalar y operar un nodo RECCNETWORK

## Antes de instalar

Usa únicamente el binario y chain spec oficiales correspondientes al runtime activo. No conectes una cadena `dev` o `local` del template al RPC público de RECCNETWORK y no generes un génesis propio para intentar unirte a la red.

El repositorio de documentación no incluye binarios, chain specs, keystores ni archivos de configuración de producción. Obtén el paquete de nodo y el chain spec desde una publicación autorizada de RECCNETWORK y verifica su hash antes de ejecutarlos.

## Preparar el servidor

1. Instala el binario oficial en una ruta administrada por el sistema.
2. Crea un usuario de sistema sin permisos de administrador para el servicio.
3. Usa un directorio de datos exclusivo, con permisos restringidos y espacio SSD suficiente para el modo de almacenamiento configurado.
4. Abre el puerto P2P configurado para el tráfico entrante y saliente del nodo.
5. Deja el RPC en loopback o detrás de una red privada autenticada. No expongas métodos de firma o administración a Internet.
6. Configura un gestor de servicios para iniciar el nodo al arrancar, reiniciarlo ante fallos y enviar sus logs al journal del sistema.

## Ejemplo de arranque de un nodo de lectura

Este ejemplo usa nombres de archivo de muestra. Sustitúyelos por el binario y chain spec oficiales entregados para la red:

```sh
solochain-template-node \
  --chain /etc/reccnetwork/reccnetwork-chain-spec.json \
  --base-path /var/lib/reccnetwork \
  --name recc-full-node \
  --listen-addr /ip4/0.0.0.0/tcp/30333 \
  --rpc-port 9944 \
  --rpc-methods Safe \
  --no-telemetry
```

El comando ilustra flags del cliente SoloChain. Antes de usarlo, confirma con `solochain-template-node --help` que coinciden con la versión del binario distribuido. Mantén el RPC accesible solo desde localhost, salvo que un proxy autenticado y filtrado lo publique deliberadamente.

## Verificar sincronización

Con el RPC local disponible, comprueba el nombre de la cadena, la versión y los bloques:

```sh
curl -sS http://127.0.0.1:9944 \
  -H 'content-type: application/json' \
  --data '{"jsonrpc":"2.0","id":1,"method":"system_chain","params":[]}'
```

En una integración WebSocket, consulta también `state_getRuntimeVersion` y `chain_getBlockHash` para el bloque `0`. El nombre, versión y hash de génesis deben coincidir con la publicación y los endpoints oficiales. Compara los bloques finalizados; el mejor bloque puede ir por delante de la finalización.

## Servicio y mantenimiento

- Ejecuta el proceso con un usuario de sistema de privilegios mínimos.
- Guarda la configuración no secreta en archivos con permisos restringidos y deja secretos fuera del repositorio.
- Usa snapshots/copias de datos con el nodo detenido cuando el formato del cliente lo requiera; comprueba el archivo y documenta un ensayo de recuperación.
- Reinicia un nodo a la vez durante mantenimiento y revisa que vuelva a sincronizar y conectarse.
- Antes de actualizar, confirma el hash del binario y la compatibilidad con el runtime activo; conserva el procedimiento de reversión aprobado.
- Revisa `system_health`, altura finalizada, peers, logs, espacio libre y estado del servicio.

## Convertirlo en validador

Un nodo sincronizado no se convierte automáticamente en validador. Revisa la [guía de validadores](validators.md) para claves de sesión, staking, registro on-chain y elección.
