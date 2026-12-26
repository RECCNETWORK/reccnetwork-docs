<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. This document is licensed CC BY 4.0; marks are reserved separately.
-->

# Licencias y titularidad por componente

La red usa software del Polkadot SDK y aplicaciones, herramientas y módulos RECCNETWORK. No hay una licencia única que cubra todos esos componentes. La licencia visible en un archivo o paquete gobierna ese material y no reemplaza licencias de terceros.

## Inventario y alcance de la revisión

Esta tabla se basa en los manifiestos y encabezados del árbol de trabajo local revisado el 26 de diciembre de 2026. El repositorio público `reccnetwork-docs` contiene documentación, no el código fuente del nodo ni de las herramientas. Por eso GitHub no ofrece aquí una auditoría reproducible de cada fuente, archivo generado o dependencia. Los cambios de licencia indicados abajo ya se aplicaron en el árbol de trabajo local; el código no se publicó en este repositorio.

| Componente | Evidencia y licencia | Permisos y condiciones |
|---|---|---|
| Documentación de este repositorio | [CC BY 4.0](LICENSE.md) | Se puede compartir, adaptar y usar comercialmente con atribución, enlace a la licencia e indicación de cambios. La licencia no incluye marcas, código ajeno ni contenido de terceros. |
| Ejemplo `examples/connect.mjs` | `Apache-2.0` en el encabezado SPDX | Se puede usar, modificar, distribuir y comercializar respetando Apache-2.0 y sus avisos. La marca RECCNETWORK® queda fuera. |
| Polkadot SDK en el checkout local | Basado en el commit [`6ab53982513b24e03de15736cb45a87e5daa6919`](https://github.com/paritytech/polkadot-sdk/tree/6ab53982513b24e03de15736cb45a87e5daa6919). El workspace raíz declara `GPL-3.0-only`; algunos paquetes declaran otras licencias. | Cumplir la licencia exacta de cada paquete y archivo. No aplicar GPL-3.0-only al SDK entero ni reemplazar avisos originales por una licencia RECC. |
| Paquetes del SDK `sp-api` y `sc-service` | En ese checkout, `sp-api` declara `Apache-2.0`; `sc-service` declara `GPL-3.0-or-later WITH Classpath-exception-2.0`. | Los avisos y obligaciones son distintos. Consultar el manifiesto y archivo de licencia de cada crate usado por el build. |
| Plantillas SoloChain node/runtime | Sus manifiestos individuales declaran `Unlicense`, pero los archivos locales tienen cambios RECC. | La licencia de la plantilla no convierte automáticamente los cambios RECC en Unlicense. Los archivos mezclados conservan los derechos y avisos del código heredado; separar y marcar aportes RECC antes de relicenciar esos archivos. |
| Código fuente propio RECC: pallets `recc-bridge` y `recc-presale` | Sus `Cargo.toml` y fuentes Rust declaran `LicenseRef-RECCNETWORK-Proprietary`; cada paquete contiene [la licencia RECC](licenses/LICENSE-RECCNETWORK-Proprietary.md). El repositorio público de documentación no incluye estos archivos de código. | El cliente oficial se puede descargar, compilar y operar sin cambios como nodo o validador, sin autorización comercial individual. Modificar, redistribuir o comercializar estos componentes requiere licencia escrita de RECCNETWORK. Las modificaciones autorizadas deben publicarse y conservar el código original y sus avisos. |
| Contrato RECC y fixtures propios | El contrato y los fixtures locales declaran `LicenseRef-RECCNETWORK-Proprietary`. El baseline histórico `ReccBridgeVaultV1.sol` conserva `Apache-2.0`. | El contrato está en la categoría RECC de autorización. El baseline mantiene Apache-2.0; no se ha cambiado esa licencia. La condición de licencia no indica que el puente esté activo. |
| RECC Wallet PWA, sitio y herramientas propias | Los archivos fuente RECC revisados llevan `SPDX-License-Identifier: LicenseRef-RECCNETWORK-Proprietary`; los paquetes con `package.json` declaran ese identificador y tienen copia de la licencia. Las dependencias conservan sus licencias. Estas fuentes no están en el repositorio público de documentación. | Consultar la licencia RECC para los permisos aplicables. La operación no modificada del cliente oficial como nodo o validador está permitida sin autorización comercial individual. Otros usos, modificaciones, redistribución o comercialización requieren licencia escrita. Las modificaciones autorizadas se publican y conservan avisos y código original. |
| Aplicación móvil `apps/recc-wallet` | Su `package.json` declara `Apache-2.0`; el README local identifica origen SubWallet y el código incluye avisos SubWallet/Polkadot. | Conservar Apache-2.0 y todos los avisos de autores y dependencias. El repositorio local no conserva el commit exacto del origen, por lo que la revisión de procedencia no es línea por línea. |
| Dependencias, SDKs y servicios de terceros | Cada paquete y proveedor publica sus propias licencias o condiciones. | Mantener sus licencias y avisos. Los lockfiles identifican dependencias y versiones, pero no sustituyen los textos de licencia ni una revisión de redistribución. |
| RPC e infraestructura pública | [Condiciones de uso](docs/terms-of-use.md) | Uso gratuito sujeto a límites técnicos. No se promete disponibilidad continua ni un SLA, salvo publicación expresa. Servicios privados requieren autorización. |
| Marca, logotipo, nombre y colores | [Política de marcas](TRADEMARK.md) | RECCNETWORK®, RECC, logotipo e identidad visual se reservan. Ninguna licencia de código o documentación concede derechos de marca. |

## Licencia RECCNETWORK para código restringido

Los archivos que llevan `SPDX-License-Identifier: LicenseRef-RECCNETWORK-Proprietary` se rigen por la [licencia RECCNETWORK de autorización](licenses/LICENSE-RECCNETWORK-Proprietary.md). La licencia permite inspeccionar y leer el código. También permite obtener, compilar y operar sin cambios el cliente oficial únicamente para operar un nodo o participar como validador bajo las reglas del protocolo.

El uso de esos archivos en otro producto, su redistribución, modificación o comercialización necesita una licencia escrita de RECCNETWORK. Si RECCNETWORK autoriza una modificación, la autorización escrita debe especificar alcance, componentes, derechos de uso, condiciones de distribución y, cuando corresponda, condiciones comerciales. Quien la realiza debe entregar a RECCNETWORK el código completo de las modificaciones y mejoras, incluidos los archivos necesarios para reproducirlas y compilarlas; conservar copyright, SPDX, licencias originales y procedencia; e identificar claramente archivos originales y cambios. No puede eliminar, sustituir ni limitar licencias de terceros. No puede distribuir ni comercializar los cambios salvo permiso escrito expreso. RECCNETWORK podrá evaluar, integrar, mantener, modificar y utilizar las mejoras conforme a los derechos acordados por escrito. La publicación pública y la incorporación al cliente oficial quedan a criterio de RECCNETWORK salvo acuerdo expreso. La autorización no transfiere automáticamente la titularidad del código original ni de las nuevas aportaciones; esos derechos deben acordarse expresamente. Crear un producto independiente que solo se conecta a RPC públicos no requiere una licencia de este código.

Esta licencia propietaria no es una licencia de código abierto. Los componentes que declaran Apache-2.0, GPL, Unlicense u otra licencia abierta conservan sus propios permisos.

## Términos usados

- **Permisiva abierta:** permite usos amplios, incluidos modificación, distribución y comercialización, si se cumplen avisos y condiciones. Apache-2.0 no obliga por sí sola a publicar cambios bajo Apache.
- **Copyleft:** licencia como GPL que establece condiciones específicas para distribuir obras cubiertas y el código fuente correspondiente. El alcance se determina por componente y licencia.
- **Source-available / disponible para inspección:** el código se puede leer públicamente, pero esa visibilidad no concede por sí sola permisos para usarlo, modificarlo o redistribuirlo.
- **Propietaria RECCNETWORK:** requiere autorización escrita para los usos indicados; las modificaciones que se autoricen deben publicarse con el original y los avisos conservados.
- **Unlicense:** licencia permisiva orientada a dedicar el material cubierto al dominio público. No se propaga automáticamente a dependencias, marcas o contenido ajeno.

## Reglas de conservación

1. No eliminar ni sustituir avisos SPDX, copyright, autoría o licencias de terceros.
2. No aplicar una licencia RECC a archivos heredados de Polkadot SDK, SubWallet u otros terceros.
3. En archivos mezclados, separar las partes RECC antes de asignarles una licencia propia. Una declaración del paquete no prueba por sí sola quién posee todos los derechos de su contenido.
4. Una licencia no se cambia retroactivamente para copias ya distribuidas bajo otros términos. Para relicenciar una versión futura, se requieren derechos de todos los titulares y contribuyentes necesarios.
5. Las contribuciones nuevas deben identificar autor, procedencia, licencia de las dependencias y destino público de los cambios.

## Referencias

- [Polkadot SDK en el commit usado](https://github.com/paritytech/polkadot-sdk/tree/6ab53982513b24e03de15736cb45a87e5daa6919)
- [SubWallet-Extension](https://github.com/Koniverse/SubWallet-Extension)
- [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0)
- [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)
- [Unlicense](https://unlicense.org/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
