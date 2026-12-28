<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. This documentation is licensed CC BY 4.0; marks are reserved separately.
-->

# Guía práctica para operar un validador RECCNETWORK

Esta guía instala un nodo Linux x86_64 para RECCNETWORK y describe cómo registrarlo como validador. Los parámetros económicos y de staking cambian: consulta siempre el runtime conectado antes de firmar. **Tener el servicio funcionando, registrar claves o llamar `validate` no garantiza que el validador sea elegido.**

## 1. Requisitos del servidor

El release publicado es Linux x86_64. Como perfil inicial recomendado para un validador dedicado, usa Ubuntu Server 24.04 LTS o posterior, 4 núcleos de CPU, 16 GB de RAM, 1 TB de NVMe y una conexión estable sin límite de transferencia bajo. Estos son valores de planificación, no mínimos impuestos por el protocolo; el uso real depende del crecimiento de la base de datos y de la carga. Mantén al menos 20% de disco libre y supervisa RAM, CPU, I/O y red.

Instala herramientas básicas y actualiza el servidor:

```sh
sudo apt update
sudo apt install -y ca-certificates curl jq ufw
sudo apt upgrade -y
```

No hace falta instalar Rust para ejecutar el binario precompilado. Descarga el cliente solamente desde [reccnetwork-node releases](https://github.com/RECCNETWORK/reccnetwork-node/releases/latest).

## 2. Descargar y verificar el cliente V110

En la página del release `v1.1.0`, descarga estos dos assets en el servidor: `reccnetwork-node-linux-x86_64` y `reccnetwork-mainnet-v110.raw.json` (ubicado en el directorio de chain spec del release). Descarga también `manifest.json` si quieres consultar los metadatos de publicación. Verifica los hashes publicados antes de instalar:

```sh
sha256sum reccnetwork-node-linux-x86_64 reccnetwork-mainnet-v110.raw.json
```

Los valores esperados del release son:

```text
6ef97ecb269f3298c80984f0e5c8e27d8278e9db1f12e76cea7cd6f41fc74925  reccnetwork-node-linux-x86_64
99772289a67fd32a544ae6c133266f127b08a7943a2de8d34e78068bfb4d43a3  reccnetwork-mainnet-v110.raw.json
```

Detén la instalación si los hashes no coinciden. El hash de génesis esperado es `0xb2fcd91f3a771dfe516305a6550b2d057df5e5a044c496c2fe9179881271cf6d`; el release es runtime specVersion 110. Comprueba el cliente:

```sh
chmod 0755 reccnetwork-node-linux-x86_64
./reccnetwork-node-linux-x86_64 --version
```

## 3. Crear usuario y colocar archivos

Ejecuta estos comandos desde el directorio donde descargaste y verificaste los archivos:

```sh
sudo useradd --system --home-dir /var/lib/reccnetwork --shell /usr/sbin/nologin reccnode
sudo install -d -o reccnode -g reccnode -m 0750 /var/lib/reccnetwork
sudo install -d -o root -g reccnode -m 0750 /etc/reccnetwork
sudo install -o root -g root -m 0755 reccnetwork-node-linux-x86_64 /usr/local/bin/reccnetwork-node
sudo install -o root -g reccnode -m 0640 reccnetwork-mainnet-v110.raw.json /etc/reccnetwork/reccnetwork-mainnet-v110.raw.json
```

El usuario `reccnode` es dueño del directorio de datos. No copies el keystore de otra persona ni reutilices una identidad de validador ajena.

## 4. Firewall y conectividad P2P

El puerto P2P predeterminado del ejemplo es TCP 30333. Permite ese puerto entrante en el firewall del servidor y también en el firewall del proveedor si existe:

```sh
sudo ufw allow OpenSSH
sudo ufw allow 30333/tcp
sudo ufw enable
sudo ufw status verbose
```

No abras públicamente RPC 9933 ni Prometheus 9615. El RPC se usa aquí únicamente desde `127.0.0.1`. El bootnode de V110 es `/ip4/2.29.189.232/tcp/30336/p2p/12D3KooWLG3kjYJoZXLyjnrCQ7TKUX8XVPY31FhLkEg6MuEHiNkv`.

## 5. Instalar y arrancar systemd

Descarga `reccnetwork-validator.service` desde [`ops/` del repositorio del nodo](https://github.com/RECCNETWORK/reccnetwork-node/tree/main/ops). Edita `--name recc-validator-change-me` y asigna un nombre único, por ejemplo `--name validator-mi-operador`. No pongas claves ni secretos en ese nombre ni en el unit.

```sh
sudo install -o root -g root -m 0644 reccnetwork-validator.service /etc/systemd/system/reccnetwork-validator.service
sudo systemctl daemon-reload
sudo systemctl enable --now reccnetwork-validator
sudo systemctl status reccnetwork-validator --no-pager
sudo journalctl -u reccnetwork-validator -f
```

El unit completo está versionado en el repositorio del cliente: [reccnetwork-validator.service](https://github.com/RECCNETWORK/reccnetwork-node/blob/main/ops/reccnetwork-validator.service). Guarda la base de datos bajo `/var/lib/reccnetwork`; deja que el nodo sincronice antes de registrarlo. La primera sincronización puede tardar.

## 6. Confirmar red, runtime y sincronización

Con el RPC local en el puerto 9933, consulta:

```sh
RPC=http://127.0.0.1:9933
curl -sS "$RPC" -H 'Content-Type: application/json' --data '{"jsonrpc":"2.0","id":1,"method":"system_chain","params":[]}' | jq
curl -sS "$RPC" -H 'Content-Type: application/json' --data '{"jsonrpc":"2.0","id":1,"method":"chain_getBlockHash","params":[0]}' | jq
curl -sS "$RPC" -H 'Content-Type: application/json' --data '{"jsonrpc":"2.0","id":1,"method":"state_getRuntimeVersion","params":[]}' | jq
curl -sS "$RPC" -H 'Content-Type: application/json' --data '{"jsonrpc":"2.0","id":1,"method":"system_health","params":[]}' | jq
curl -sS "$RPC" -H 'Content-Type: application/json' --data '{"jsonrpc":"2.0","id":1,"method":"system_syncState","params":[]}' | jq
```

El resultado debe identificar RECCNETWORK, devolver el hash de génesis indicado arriba y runtime specVersion `110`. En `system_health`, `isSyncing` debe ser `false` y `peers` debe ser mayor que cero. `system_syncState` permite comparar `currentBlock` con `highestBlock`. Una conexión RPC local no prueba por sí sola que la ruta de red o el estado del validador estén correctos.

## 7. Generar y registrar claves de sesión

Las claves de sesión son distintas de la cuenta que vincula RTS. El nodo crea las claves privadas localmente en su keystore cuando llamas `author_rotateKeys`; el resultado es un paquete **público** codificado en hex. Mantén privado `/var/lib/reccnetwork` y sus copias de seguridad.

Con el nodo sincronizado, ejecuta desde el servidor:

```sh
curl --fail-with-body --silent --show-error http://127.0.0.1:9933 \
  -H 'Content-Type: application/json' \
  --data '{"jsonrpc":"2.0","id":1,"method":"author_rotateKeys","params":[]}' \
  | jq -er '.result'
```

Guarda el valor `0x…` que devuelve. Es la clave pública codificada, necesaria para registrar las claves; no es una seed. No compartas frases semilla, secretos, archivos de keystore ni el directorio de datos. Si el RPC devuelve error, revisa `journalctl` y confirma que el nodo local está arriba y sincronizado. No expongas este RPC a Internet.

Con una cartera Substrate compatible conectada a RECCNETWORK, firma `Session.setKeys` (en algunas interfaces aparece como `session.setKeys`) con:

- `keys`: el resultado público completo de `author_rotateKeys`.
- `proof`: `0x`.

Comprueba que se finalizó y que las claves aparecen en la cola de sesión. También puedes comprobar que el nodo reconoce el paquete público, sustituyendo el marcador:

```sh
curl --fail-with-body --silent --show-error http://127.0.0.1:9933 \
  -H 'Content-Type: application/json' \
  --data '{"jsonrpc":"2.0","id":1,"method":"author_hasSessionKeys","params":["0xPEGA_AQUI_LA_CLAVE_PUBLICA"]}' \
  | jq
```

La respuesta debe ser `true`. Esto solo verifica que el keystore local tiene las claves correspondientes; aún no confirma elección como validador.

## 8. Vincular RTS y activar la intención de validar

Antes de firmar, consulta en la metadata y el estado del runtime vigente `Staking.MinValidatorBond`, `Staking.MinCommission`, `Session.Validators`, las preferencias individuales y el saldo disponible para comisiones. No uses mínimos ni comisiones de capturas históricas.

Desde la cartera conectada a RECCNETWORK, usando la cuenta que operará el validador:

1. Firma `Staking.bond` con al menos el mínimo vigente y conserva RTS líquido para las comisiones.
2. Firma `Session.setKeys` con la clave pública generada por el nodo y `proof = 0x`.
3. Firma `Staking.validate` con una comisión dentro de las reglas vigentes y la preferencia deseada de aceptar nominaciones.
4. Espera la finalización de cada llamada y revisa los eventos y el estado resultante.

La secuencia puede ajustarse según la cartera y metadata actual. Usa la interfaz para construir las llamadas del runtime actual; no firmes datos SCALE copiados de otra versión. La aceptación de `validate` registra intención, pero la elección depende del conjunto activo y de las reglas de la era.

## 9. Verificar que está activo

Después de una elección de era/sesión, consulta `Session.Validators` y `Staking.Validators` desde una interfaz Substrate conectada a RECCNETWORK. Busca la cuenta de validador y confirma que tiene las claves asociadas. Revisa también en el nodo que no está sincronizando y mantiene peers. Si la cuenta está en `Staking.Validators` pero no en `Session.Validators`, no la presentes como miembro activo. La competencia, el stake y los límites del runtime pueden dejar fuera a una cuenta aunque haya llamado `validate`.

## 10. Supervisión y respuesta a fallos

Comandos útiles:

```sh
sudo systemctl is-active reccnetwork-validator
sudo systemctl status reccnetwork-validator --no-pager
sudo journalctl -u reccnetwork-validator --since '30 minutes ago' --no-pager
df -h /var/lib/reccnetwork
free -h
uptime
```

Supervisa el endpoint Prometheus local `http://127.0.0.1:9615/metrics` desde un colector privado si lo tienes. No publiques 9615 directamente. Configura alertas en tu plataforma de operación al menos para: servicio detenido/reinicios repetidos, cero peers, sincronización o retraso persistente respecto al RPC de referencia, disco por encima de 80%, presión de memoria, runtime inesperado y ausencia de producción cuando el validador está activo. El endpoint de métricas no envía alertas por sí mismo.

Si el nodo pierde sincronización, primero revisa conectividad P2P, espacio disponible, logs y que el runtime/genesis correspondan al release. No borres la base de datos ni rotes claves como primera respuesta. Para reiniciar después de corregir la causa: `sudo systemctl restart reccnetwork-validator`.

## 11. Respaldo y recuperación

El material esencial es el keystore del nodo dentro de `/var/lib/reccnetwork`; perderlo puede impedir que el validador firme con las claves de sesión registradas. Respalda el directorio completo cifrado, restringe el acceso y conserva una copia fuera del servidor. No lo subas a GitHub ni lo envíes por chat.

Para un respaldo consistente, detén el servicio, copia el directorio de datos a almacenamiento cifrado, confirma el archivo y vuelve a arrancar:

```sh
sudo systemctl stop reccnetwork-validator
sudo tar --numeric-owner -czf /ruta-segura/reccnetwork-validator-base.tar.gz -C /var/lib reccnetwork
sudo systemctl start reccnetwork-validator
sudo systemctl status reccnetwork-validator --no-pager
```

La base de datos de cadena puede volver a sincronizarse tras una pérdida; el keystore no se debe regenerar sin planificar la actualización on-chain de claves. Para restaurar, detén el servicio, valida primero la copia, restaura `/var/lib/reccnetwork` con propietario `reccnode:reccnode` y modo restrictivo, y luego inicia el servicio. Prueba periódicamente la legibilidad de la copia sin publicar ni revelar claves.

## Referencias

- [Release V110 y hashes](https://github.com/RECCNETWORK/reccnetwork-node/releases/tag/v1.1.0)
- [Unit systemd versionado](https://github.com/RECCNETWORK/reccnetwork-node/blob/main/ops/reccnetwork-validator.service)
- [Staking y delegación RTS](staking.md)
- [Operación general de nodos](run-node.md)
