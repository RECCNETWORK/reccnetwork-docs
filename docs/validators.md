<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. This documentation is licensed CC BY 4.0; marks are reserved separately.
-->

# Participar como validador

La participación requiere un nodo compatible con el runtime activo, claves de sesión registradas, RTS vinculado y una llamada de validación aceptada por el runtime. Registrar claves o intención de validar no garantiza elección.

Para el procedimiento completo de instalación y operación, consulta la [guía práctica para operar un validador](validator-operations.md). Incluye el servicio systemd, RPC local, generación ejecutable de claves, configuración on-chain, supervisión y recuperación.

## Cliente para validadores

El cliente Linux x86_64, el código RECC V110, el runtime Wasm y el chain spec con génesis verificada se publican en el [release oficial de reccnetwork-node](https://github.com/RECCNETWORK/reccnetwork-node/releases/latest). Verifica los hashes SHA-256 publicados antes de ejecutar los archivos. Consulta [Instalar y operar un nodo](run-node.md) para sus límites de conexión.

El chain spec publica el bootnode `/ip4/2.29.189.232/tcp/30336/p2p/12D3KooWLG3kjYJoZXLyjnrCQ7TKUX8XVPY31FhLkEg6MuEHiNkv`, operado como nodo full no validador. No configures como bootnode las direcciones loopback de los nodos internos.

## Proceso on-chain

La secuencia de vinculación, nominación, registro de sesión, elección, comisión, recompensas y desbloqueo está en [Staking y delegación de RTS](staking.md). Los valores son una captura del runtime consultado y deben volver a verificarse antes de operar.

La cuenta de staking firma Staking.bond y Staking.validate. Las claves públicas del nodo se registran mediante Session.set_keys; las claves privadas permanecen bajo control del operador y no deben publicarse. Luego hay que comprobar que la cuenta entró al conjunto activo.

La generación de claves se ejecuta localmente mediante `author_rotateKeys`; consulta el procedimiento y la verificación en [la guía práctica](validator-operations.md).

## Seguridad y operación

- Limita RPC administrativo a localhost o a una red privada protegida.
- No compartas seeds, claves privadas, keystores, tokens ni respaldos con material secreto.
- Verifica la versión del runtime y el estado on-chain después de cada operación.
- Supervisa sincronización, peers, producción de bloques, finalización, espacio de disco y cambios de runtime.
- No presentes un nodo sincronizado como validador activo hasta comprobar su presencia en Session.Validators.
