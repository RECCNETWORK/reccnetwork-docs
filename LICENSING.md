<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. This document is licensed CC BY 4.0; marks are reserved separately.
-->

# Licencias y titularidad por componente

La red usa software del Polkadot SDK y aplicaciones, herramientas y módulos RECCNETWORK. No hay una licencia única que cubra todos esos componentes. La licencia visible en un archivo o paquete gobierna ese material y no reemplaza licencias de terceros.

## Inventario y alcance de la revisión

Este inventario recoge los resultados de una revisión local de manifiestos, encabezados SPDX, archivos de licencia y referencias de procedencia del árbol de trabajo de RECCNETWORK, realizada el 26 de diciembre de 2026.

**Alcance y limitaciones:** el repositorio público `reccnetwork-docs` contiene documentación y referencias sobre los componentes, pero no incluye el código fuente completo del nodo, runtime, pallets, contratos ni herramientas propietarias descritas en este inventario. Por tanto, la información relativa a esos componentes corresponde a una revisión local declarada y no constituye una auditoría independiente, reproducible ni verificable íntegramente a partir del contenido publicado en GitHub.

Las licencias y modificaciones descritas en las filas correspondientes reflejan el estado observado durante esa revisión local. Su presencia, aplicación y alcance en el código fuente no deben interpretarse como una confirmación de que dichos archivos o cambios estén publicados en este repositorio.

Este inventario es informativo y debe contrastarse con los repositorios, versiones, manifiestos, archivos fuente y dependencias correspondientes antes de tomar decisiones de distribución, modificación, comercialización o relicenciamiento. Las licencias originales de terceros prevalecen sobre cualquier descripción general de este documento.

| Componente | Evidencia y licencia | Permisos y condiciones |
|---|---|---|
| Documentación de este repositorio | [CC BY 4.0](LICENSE.md) | Se puede compartir, adaptar y usar comercialmente con atribución, enlace a la licencia e indicación de cambios. La licencia no incluye marcas, código ajeno ni contenido de terceros. |
| Ejemplo `examples/connect.mjs` | `Apache-2.0` en el encabezado SPDX | Se puede usar, modificar, distribuir y comercializar respetando Apache-2.0 y sus avisos. La marca RECCNETWORK® queda fuera. |
| Polkadot SDK en el checkout local | Basado en el commit [`6ab53982513b24e03de15736cb45a87e5daa6919`](https://github.com/paritytech/polkadot-sdk/tree/6ab53982513b24e03de15736cb45a87e5daa6919). El workspace raíz declara `GPL-3.0-only`; algunos paquetes declaran otras licencias. | Cumplir la licencia exacta de cada paquete y archivo. No aplicar GPL-3.0-only al SDK entero ni reemplazar avisos originales por una licencia RECC. |
| Paquetes del SDK `sp-api` y `sc-service` | En ese checkout, `sp-api` declara `Apache-2.0`; `sc-service` declara `GPL-3.0-or-later WITH Classpath-exception-2.0`. | Los avisos y obligaciones son distintos. Consultar el manifiesto y archivo de licencia de cada crate usado por el build. |
| Plantillas SoloChain node/runtime | Sus manifiestos individuales declaran `Unlicense`, pero los archivos locales tienen cambios RECC. | La licencia de la plantilla no convierte automáticamente los cambios RECC en Unlicense. Los archivos mezclados conservan los derechos y avisos del código heredado; separar y marcar aportes RECC antes de relicenciar esos archivos. |
| Código fuente propio RECC: pallets `recc-bridge` y `recc-presale` | El bundle fuente V110 está en el [repositorio reccnetwork-node](https://github.com/RECCNETWORK/reccnetwork-node/tree/main/source/v110). Sus paquetes declaran `LicenseRef-RECCNETWORK-Proprietary`; esta tabla y la licencia específica rigen los permisos. | El cliente oficial puede descargarse, compilarse y operarse sin modificaciones para ejecutar un nodo o participar como validador, sin autorización comercial individual. Cualquier otro uso del código propietario, incluida su modificación, incorporación a otro producto, redistribución, sublicenciamiento o comercialización, requiere la autorización escrita correspondiente. Cuando se autoricen modificaciones, deberán entregarse a RECCNETWORK con el código completo y reproducible, conservar los avisos y licencias aplicables e identificar los archivos originales y los cambios. La autorización para modificar no implica permiso automático para publicar, distribuir o comercializar las mejoras. La publicación pública y su incorporación al cliente oficial quedan a criterio de RECCNETWORK, salvo acuerdo escrito en contrario. |
| Contrato RECC y fixtures propios | El contrato y los fixtures locales declaran `LicenseRef-RECCNETWORK-Proprietary`. El baseline histórico `ReccBridgeVaultV1.sol` conserva `Apache-2.0`. | El contrato está en la categoría RECC de autorización. El baseline mantiene Apache-2.0; no se ha cambiado esa licencia. La condición de licencia no indica que el puente esté activo. |
| RECC Wallet PWA, sitio y herramientas propias | Los archivos fuente RECC revisados llevan `SPDX-License-Identifier: LicenseRef-RECCNETWORK-Proprietary`; los paquetes con `package.json` declaran ese identificador y tienen copia de la licencia. Las dependencias conservan sus licencias. Estas fuentes no están en el repositorio público de documentación. | La operación sin modificaciones del cliente oficial para ejecutar un nodo o participar como validador está permitida sin autorización comercial individual, conforme a la licencia RECC aplicable. Otros usos, modificaciones, redistribución, sublicenciamiento o comercialización requieren autorización escrita. Las modificaciones autorizadas deben entregarse a RECCNETWORK con el código fuente completo y reproducible, conservar los avisos y licencias originales e identificar los archivos originales y los cambios introducidos. La autorización no concede automáticamente derechos de publicación, distribución ni comercialización. RECCNETWORK decide sobre la publicación pública y la incorporación de las mejoras al cliente oficial, salvo acuerdo escrito en contrario. |
| Aplicación móvil `apps/recc-wallet` | Su `package.json` declara `Apache-2.0`; el README local identifica origen SubWallet y el código incluye avisos SubWallet/Polkadot. | Conservar Apache-2.0 y todos los avisos de autores y dependencias. El repositorio local no conserva el commit exacto del origen, por lo que la revisión de procedencia no es línea por línea. |
| Dependencias, SDKs y servicios de terceros | Cada paquete y proveedor publica sus propias licencias o condiciones. | Mantener sus licencias y avisos. Los lockfiles identifican dependencias y versiones, pero no sustituyen los textos de licencia ni una revisión de redistribución. |
| RPC e infraestructura pública | [Condiciones de uso](docs/terms-of-use.md) | Uso gratuito sujeto a límites técnicos. No se promete disponibilidad continua ni un SLA, salvo publicación expresa. Servicios privados requieren autorización. |
| Marca, logotipo, nombre y colores | [Política de marcas](TRADEMARK.md) | RECCNETWORK®, RECC, logotipo e identidad visual se reservan. Ninguna licencia de código o documentación concede derechos de marca. |

## Licencia RECCNETWORK para código restringido

Los archivos que llevan `SPDX-License-Identifier: LicenseRef-RECCNETWORK-Proprietary` se rigen por la [licencia RECCNETWORK de autorización](licenses/LICENSE-RECCNETWORK-Proprietary.md). La licencia permite inspeccionar y leer el código. También permite obtener, compilar y operar sin cambios el cliente oficial únicamente para operar un nodo o participar como validador bajo las reglas del protocolo.

El uso de esos archivos en otro producto, su redistribución, modificación o comercialización necesita una licencia escrita de RECCNETWORK. Si RECCNETWORK autoriza una modificación, la autorización escrita debe especificar alcance, componentes, derechos de uso, condiciones de distribución y, cuando corresponda, condiciones comerciales. Quien la realiza debe entregar a RECCNETWORK el código completo de las modificaciones y mejoras, incluidos los archivos necesarios para reproducirlas y compilarlas; conservar copyright, SPDX, licencias originales y procedencia; e identificar claramente archivos originales y cambios. No puede eliminar, sustituir ni limitar licencias de terceros. No puede distribuir ni comercializar los cambios salvo permiso escrito expreso. RECCNETWORK podrá evaluar, integrar, mantener, modificar y utilizar las mejoras conforme a los derechos acordados por escrito. La publicación pública y la incorporación al cliente oficial quedan a criterio de RECCNETWORK salvo acuerdo expreso. La autorización no transfiere automáticamente la titularidad del código original ni de las nuevas aportaciones; esos derechos deben acordarse expresamente. Crear un producto independiente que solo se conecta a RPC públicos no requiere una licencia de este código.

Esta licencia propietaria no es una licencia de código abierto. Los componentes que declaran Apache-2.0, GPL, Unlicense u otra licencia abierta conservan sus propios permisos.

## Visibilidad pública, licencias y derechos de uso

La publicación de repositorios, archivos, documentación o código fuente en GitHub u otras plataformas públicas no implica, por sí sola, que RECCNETWORK conceda derechos de uso, modificación, reproducción, distribución, comercialización o sublicenciamiento sobre su contenido. La visibilidad pública y los permisos de propiedad intelectual son conceptos independientes.

### 1. Contenido público

El contenido publicado puede ser consultado y examinado por cualquier persona, salvo restricciones específicas de acceso. La posibilidad de visualizar, descargar o acceder técnicamente a un archivo no constituye autorización general para reutilizarlo, incorporarlo a otros proyectos, modificarlo o distribuirlo.

### 2. Componentes de código abierto

Únicamente se consideran de código abierto los componentes que RECCNETWORK identifique expresamente con una licencia de código abierto aplicable, como Apache License 2.0, MIT u otra licencia compatible. El uso, modificación, reproducción y distribución de dichos componentes se rige exclusivamente por los términos de su licencia correspondiente.

### 3. Componentes propietarios

Los archivos y componentes identificados bajo la licencia propietaria de RECCNETWORK permanecen sujetos a sus condiciones específicas. Su publicación para consulta pública no concede derechos generales de reproducción, modificación, distribución, comercialización, sublicenciamiento ni incorporación a productos de terceros. Cualquier permiso adicional deberá concederse expresamente y por escrito por RECCNETWORK.

### 4. Componentes de terceros

Los componentes, bibliotecas, dependencias y materiales pertenecientes a terceros conservan sus respectivas licencias y avisos originales. RECCNETWORK no pretende modificar, sustituir ni ampliar los derechos concedidos por los titulares de dichos componentes.

### 5. Documentación y ejemplos

La documentación técnica, los ejemplos de integración y los fragmentos de código pueden estar sujetos a licencias diferentes. Cada archivo o componente deberá identificar su licencia correspondiente. Si existe una licencia específica para un archivo, esta prevalece sobre cualquier descripción general del repositorio, sin perjuicio de los derechos de terceros.

### 6. Ausencia de autorización implícita

Ninguna publicación, demostración, explicación técnica, repositorio público, acceso a una interfaz, documentación o ejemplo debe interpretarse como una concesión implícita de derechos de propiedad intelectual sobre componentes que no hayan sido expresamente licenciados. Para determinar los permisos aplicables, deberá consultarse siempre la licencia identificada en el archivo, componente o versión correspondiente.

## Mantenimiento técnico de licencias

- **Licencia por archivo:** incorporar identificadores SPDX en los archivos de código cuando corresponda.
- **Licencia por repositorio:** este repositorio incluye [LICENSE.md](LICENSE.md), que delimita la licencia general de la documentación y sus excepciones.
- **Inventario de componentes:** mantener este archivo actualizado con las licencias propias y de terceros.

## Términos usados

- **Permisiva abierta:** permite usos amplios, incluidos modificación, distribución y comercialización, si se cumplen avisos y condiciones. Apache-2.0 no obliga por sí sola a publicar cambios bajo Apache.
- **Copyleft:** licencia como GPL que establece condiciones específicas para distribuir obras cubiertas y el código fuente correspondiente. El alcance se determina por componente y licencia.
- **Source-available / disponible para inspección:** el código se puede leer públicamente, pero esa visibilidad no concede por sí sola permisos para usarlo, modificarlo o redistribuirlo.
- **Propietaria RECCNETWORK:** requiere autorización escrita para los usos indicados; las modificaciones autorizadas deben entregarse a RECCNETWORK con el código completo y reproducible, conservar el original y sus avisos, e identificar archivos y cambios.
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
