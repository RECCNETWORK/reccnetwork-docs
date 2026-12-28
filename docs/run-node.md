<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. This documentation is licensed CC BY 4.0; marks are reserved separately.
-->

# Instalar y operar un nodo RECCNETWORK

## Cliente y runtime actuales

La red pública RECCNETWORK informa runtime V110. El repositorio [reccnetwork-node](https://github.com/RECCNETWORK/reccnetwork-node) publica el cliente Linux x86_64, su checksum, el código RECC V110 necesario para reconstruirlo y el chain spec cuyo hash de génesis coincide con la red.

Descarga el archivo del cliente desde el release oficial y verifica `checksums.sha256` antes de ejecutarlo. El runtime Wasm V110 incluido en ese repositorio es el código que ejecuta la cadena; no reemplaza el binario del cliente.

## Conexión P2P

El chain spec identifica la génesis correcta (`0xb2fcd91f3a771dfe516305a6550b2d057df5e5a044c496c2fe9179881271cf6d`) e incluye el bootnode público `/ip4/2.29.189.232/tcp/30336/p2p/12D3KooWLG3kjYJoZXLyjnrCQ7TKUX8XVPY31FhLkEg6MuEHiNkv`. No uses las direcciones loopback (`127.0.0.1`) de los servicios internos como bootnodes de internet.

## Operación

El release actual es para Linux x86_64. Para otros sistemas se requiere compilar desde el código fuente publicado siguiendo la versión fijada de Polkadot SDK y las instrucciones del repositorio del nodo. Mantén RPC administrativo en loopback o detrás de una red privada autenticada; no compartas semillas, claves privadas ni keystores.

## Confirmar la red y la sincronización

Después de iniciar el cliente, compara el nombre de red, el hash de génesis, la versión del runtime, la altura finalizada y el estado de sincronización con los valores publicados para el release. La disponibilidad de un endpoint RPC público no sustituye la descarga, verificación ni configuración de un cliente de nodo.

## Validadores

La instalación y sincronización de un nodo no lo convierte automáticamente en validador. Sigue la [guía práctica para operar un validador](validator-operations.md), que cubre servidor, systemd, firewall, sincronización, claves de sesión, staking, verificación, alertas y recuperación. Nunca compartas seeds ni claves privadas.
