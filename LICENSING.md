# Licencias y titularidad por componente

Esta página separa tres cosas distintas: quién puede consultar un repositorio, quién es titular de un desarrollo y qué permisos concede la licencia de cada componente. Que un proyecto sea visible en GitHub no convierte automáticamente su código en software de código abierto.

## Clasificación comprobada en el árbol de trabajo

La revisión de manifiestos y encabezados disponible para esta documentación se hizo el 26 de diciembre de 2026. La matriz describe declaraciones existentes; no sustituye una revisión jurídica de autoría, procedencia, dependencias o compatibilidad de distribución.

| Componente | Declaración encontrada | Clasificación correcta | Qué significa |
|---|---|---|---|
| Workspace del Polkadot SDK | El manifiesto raíz declara `GPL-3.0-only` | Copyleft fuerte para los componentes que efectivamente estén bajo esa licencia | Al distribuir una obra derivada cubierta por GPL-3.0-only, se aplican sus condiciones de redistribución, entrega de código fuente correspondiente y misma licencia. No se debe cambiar a otra licencia sin autorización. |
| Componentes individuales del Polkadot SDK | Hay manifiestos y avisos específicos por paquete; no todos heredan la licencia raíz | Licencia por componente | Revisar el `Cargo.toml`, encabezado SPDX, avisos y dependencias de cada paquete. Un manifiesto individual puede declarar otra licencia; no asumir que todo el SDK comparte una sola. |
| Plantillas SoloChain del checkout | Node y runtime declaran `Unlicense` en sus manifiestos individuales | Permisiva, con dedicación al dominio público según el texto de Unlicense | Permite reutilización amplia del material cubierto. Esa declaración no elimina las condiciones de las dependencias externas ni cambia los avisos de otros archivos. |
| Módulos RECC personalizados que declaran `Apache-2.0` | El manifiesto del paquete declara `Apache-2.0` | Código abierto permisivo | Permite usar, modificar, distribuir y explotar comercialmente el material cubierto, sujeto a conservar la licencia, avisos de copyright y avisos de cambios aplicables. No obliga por sí sola a publicar bajo Apache las modificaciones. |
| Aplicación móvil `recc-wallet` | El `package.json` declara `Apache-2.0` y el código contiene avisos Apache de SubWallet/Polkadot | Código abierto permisivo según el manifiesto, con avisos de terceros que se deben conservar | La licencia del paquete no elimina copyright, atribuciones o licencias de bibliotecas y código incorporado. No se debe quitar la procedencia SubWallet/Polkadot ni asumir titularidad exclusiva de todo el contenido. |
| Contrato Solidity y fixtures de bridge en el árbol de trabajo | Los encabezados SPDX declaran `Apache-2.0` | Código abierto permisivo según esos encabezados | Conservar el SPDX, avisos y licencia. La clasificación de licencia no indica que el puente esté activo ni autoriza a presentar esa función como operativa. |
| Código fuente de RECC sin licencia expresa | No se encontró una declaración de licencia aplicable | Todos los derechos reservados; no hay permiso general de reutilización | Puede ser público para inspección, pero copiarlo, modificarlo, redistribuirlo o usarlo en otro producto requiere autorización del titular. No llamarlo “open source”. |
| RECC Wallet PWA, sitio y herramientas propias sin licencia expresa | No se encontró una licencia en sus manifiestos principales | Todos los derechos reservados hasta que el titular publique una licencia | La disponibilidad de la aplicación o de su documentación no concede permiso sobre su código, marca o recursos. |
| Dependencias, SDK de SubWallet y bibliotecas de terceros | Sus propios paquetes, archivos y avisos contienen licencias diversas | Términos de cada tercero | Conservar atribuciones y avisos. Un `package-lock.json` ayuda a identificar paquetes y versiones, pero no sustituye los textos de licencia ni una revisión de redistribución. |
| Este repositorio de documentación | [LICENSE.md](LICENSE.md) | Consulta pública; material original con todos los derechos reservados | Se puede consultar la información aquí publicada. No se concede una licencia abierta general para reproducir o redistribuir el texto original. |

Referencias de licencia: [manifiesto del Polkadot SDK](https://github.com/paritytech/polkadot-sdk/blob/master/Cargo.toml), [texto GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html), [texto Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) y [Unlicense](https://unlicense.org/). La revisión de un archivo debe usar la versión del código que realmente se distribuye; la rama actual de un tercero puede cambiar.

## Qué significa cada etiqueta

- **Código abierto permisivo:** una licencia reconocida como Apache-2.0 o MIT autoriza usos amplios, incluidos cambios y distribución, si se cumplen sus avisos y condiciones. “Permisivo” no significa “sin conservar atribuciones”.
- **Copyleft / compartir bajo la misma licencia:** GPL-3.0-only permite usar y modificar, pero al distribuir una obra derivada cubierta hay que cumplir las obligaciones de esa GPL, incluida la licencia correspondiente y el código fuente requerido. No basta con publicar solo un binario.
- **Source-available / visible para inspección:** el código se puede leer públicamente, pero la visibilidad no concede los permisos de una licencia de código abierto. Debe decirse “disponible para consulta” o “requiere autorización”, según el caso.
- **Propietario / todos los derechos reservados:** no hay permiso general para reutilizar, modificar o distribuir. Se necesita autorización escrita del titular para esos usos.
- **Unlicense:** es una licencia permisiva orientada a dedicar el material cubierto al dominio público; revisar sus términos y la ley aplicable. No se propaga automáticamente a dependencias, marcas o contenido ajeno.

## Límites importantes

1. La licencia de un paquete solo cubre el material para el que el licenciante tiene derechos y que ese paquete incluye dentro de su alcance. No convierte código de terceros en propiedad de RECCNETWORK.
2. No se debe reemplazar una licencia de Polkadot SDK, SubWallet, una dependencia, un contrato o una contribución recibida por una licencia RECCNETWORK distinta sin tener los derechos necesarios.
3. Las declaraciones SPDX existentes son evidencia de la licencia indicada por el archivo, no una prueba independiente de titularidad. En particular, los módulos RECC con `Apache-2.0` deben conservar ese término mientras esa sea su licencia publicada.
   Si el titular pretendía restringir un componente que ya fue distribuido bajo Apache-2.0, la licencia no se cambia retroactivamente para copias ya recibidas. Una versión futura solo se puede relicenciar si todos los titulares y contribuyentes necesarios tienen derechos para autorizar el cambio.
4. El nombre, logotipos, iconos, dominios y demás marcas se administran separadamente de las licencias de software. Una licencia de código no da permiso para usar la marca.
5. Los datos públicos de la cadena, documentación de terceros y contenido incorporado pueden tener condiciones propias.

## Cómo asignar licencia a un componente nuevo

Antes de publicar una herramienta o código, registrar su titular, procedencia, dependencias, licencia de cada archivo y si se permite redistribuirlo. Luego elegir una categoría deliberadamente:

1. **Permisiva abierta:** aplicar un texto estándar, como Apache-2.0, y conservar sus avisos.
2. **Copyleft:** aplicar el texto estándar apropiado y documentar las obligaciones para distribución y código fuente.
3. **Visible pero restringida:** identificarlo como source-available y describir con precisión los usos permitidos; no usar la etiqueta open source.
4. **Propietaria:** declarar todos los derechos reservados y el canal de autorización.

Hasta que cada archivo tenga una licencia compatible y aprobada, no publicar el código propio como si estuviera bajo una licencia distinta de la que ya declara. Esta matriz se limita a orientación de repositorio y no reemplaza asesoría legal.
