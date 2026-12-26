<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# Instalar y operar un nodo RECCNETWORK

## Estado de la distribución oficial

A fecha de 26 de diciembre de 2026, el único repositorio público de RECCNETWORK disponible en GitHub es [reccnetwork-docs](https://github.com/RECCNETWORK/reccnetwork-docs). Ese repositorio publica documentación y no contiene el código fuente del nodo ni una publicación de binarios. La sección de [releases del repositorio](https://github.com/RECCNETWORK/reccnetwork-docs/releases) no contiene releases.

Por tanto, actualmente no hay en este repositorio una distribución oficial verificable para instalar. No se publican aquí el nombre del binario, una versión compatible, un enlace de descarga, un hash SHA-256, una chain spec oficial, una firma de release ni un procedimiento de actualización o recuperación. No es posible dar comandos de instalación reproducibles con la información publicada.

No uses `solochain-template-node`, un binario de terceros ni una chain spec generada localmente para conectarte a la red pública. El ejemplo anterior de template no era una instrucción oficial de instalación.

## Datos necesarios para una instalación verificable

Antes de publicar un procedimiento de producción, RECCNETWORK debe publicar, para cada release:

- El sistema operativo y la arquitectura compatibles, el nombre exacto del ejecutable y su versión.
- El enlace oficial al paquete y el hash SHA-256 del archivo descargado. Si se usa firma criptográfica, también la firma y la clave pública oficial por un canal verificable.
- La chain spec oficial correspondiente a esa versión y su hash o firma.
- El hash de génesis esperado y los valores de red/runtime con los que el operador puede comparar el nodo.
- Los comandos exactos de instalación, configuración de servicio, inicio y actualización, con una ruta de reversión compatible.
- El procedimiento de respaldo y recuperación documentado para esa versión del cliente, incluyendo qué datos se conservan y cuáles pueden reconstruirse.

Hasta que esos elementos estén publicados por RECCNETWORK, no hay una secuencia oficial de comandos que pueda reproducirse desde esta documentación.

## Comprobaciones de seguridad para operadores

- Descarga el cliente y la chain spec únicamente desde un enlace oficial de RECCNETWORK. Comprueba el hash o la firma contra el valor publicado por un canal oficial independiente del archivo descargado.
- Antes de iniciar el nodo, confirma que la chain spec corresponde al release y que su hash de génesis coincide con el publicado para la red.
- Mantén el RPC en loopback o detrás de una red privada autenticada. No expongas métodos de firma, administración ni acceso irrestricto a Internet.
- Ejecuta el servicio con una cuenta del sistema de privilegios mínimos y restringe los permisos del directorio de datos.
- No publiques ni compartas claves privadas, seeds, keystores, tokens, archivos de configuración privados ni copias que los contengan. No guardes esos datos en este repositorio.
- No actualices un nodo de producción basándote solo en el número de versión. Confirma la compatibilidad anunciada, verifica el paquete y conserva el procedimiento de reversión oficial.
- No restaures una base de datos de una versión distinta sin instrucciones de compatibilidad y recuperación publicadas para el cliente oficial.

## Confirmar la red y la sincronización

Cuando exista un cliente oficial publicado y esté disponible un RPC local, el operador deberá comparar la identidad de cadena, el hash de génesis, la versión del runtime, la altura finalizada y el estado de sincronización con los valores publicados para el mismo release. Esta página no proporciona comandos RPC específicos porque todavía no hay una versión oficial del binario ni una especificación de red asociada publicadas aquí.

La disponibilidad de un endpoint RPC público no sustituye la descarga, verificación ni configuración de un cliente de nodo.

## Validadores

La instalación y sincronización de un nodo no lo convierte automáticamente en validador. Consulta la [guía de validadores](validators.md); sigue las instrucciones de claves y staking únicamente cuando correspondan al cliente oficial y a la versión publicada. Nunca compartas seeds ni claves privadas.
