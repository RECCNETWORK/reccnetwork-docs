<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. This documentation is licensed CC BY 4.0; marks are reserved separately.
-->

# Participar como validador

La participación requiere un nodo compatible con el runtime activo, claves de sesión registradas, RTS vinculado y una llamada de validación aceptada por el runtime. Registrar claves o intención de validar no garantiza elección.

## Distribución del nodo

Este repositorio de documentación no publica el binario ni la chain spec del nodo. Consulta [Instalar y operar un nodo](run-node.md) para el estado y las verificaciones disponibles. No uses un binario de template ni una chain spec generada localmente como si fueran oficiales.

## Proceso on-chain

La secuencia de vinculación, nominación, registro de sesión, elección, comisión, recompensas y desbloqueo está en [Staking y delegación de RTS](staking.md). Los valores son una captura del runtime consultado y deben volver a verificarse antes de operar.

La cuenta de staking firma Staking.bond y Staking.validate. Las claves públicas del nodo se registran mediante Session.set_keys; las claves privadas permanecen bajo control del operador y no deben publicarse. Luego hay que comprobar que la cuenta entró al conjunto activo.

## Seguridad y operación

- Limita RPC administrativo a localhost o a una red privada protegida.
- No compartas seeds, claves privadas, keystores, tokens ni respaldos con material secreto.
- Verifica la versión del runtime y el estado on-chain después de cada operación.
- Supervisa sincronización, peers, producción de bloques, finalización, espacio de disco y cambios de runtime.
- No presentes un nodo sincronizado como validador activo hasta comprobar su presencia en Session.Validators.
