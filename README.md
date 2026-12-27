<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# RECCNETWORK

Documentación pública de la red RECCNETWORK para desarrolladores, operadores de nodos, validadores y usuarios.

## Conexión verificada

Comprobación de RPC: 27 de diciembre de 2026. Ambos endpoints informan runtime v110 y el mismo hash de génesis.

| Servicio | Dirección | Datos confirmados |
|---|---|---|
| RPC Substrate principal | `wss://substrate.reccnetwork.com` | Red `RECCNETWORK`, runtime 110 |
| RPC Substrate alternativo | `wss://substrate2.reccnetwork.com` | Mismo génesis y runtime 110 |
| RPC Revive/Ethereum | `https://revive.reccnetwork.com` | Chain ID `2007` (`0x7d7`) |
| Explorador | [reccscan.reccnetwork.com](https://reccscan.reccnetwork.com/) | Disponible por HTTPS |
| RECC Wallet | [reccwallet.reccnetwork.com](https://reccwallet.reccnetwork.com/) | Disponible por HTTPS |

## Guías

- [Qué es RECCNETWORK](docs/what-is-reccnetwork.md)
- [Arquitectura y parámetros de red](docs/architecture.md)
- [Desarrolladores](docs/developers.md)
- [Staking y delegación de RTS](docs/staking.md)
- [Validadores](docs/validators.md)
- [Instalar y operar un nodo](docs/run-node.md)
- [Preventa RTS y runtime v110](docs/presale-rts.md)
- [Contratos y activos](docs/contracts-and-assets.md)
- [RECC Wallet y explorador](docs/wallet-dex-explorer.md)
- [Puente USDt de Polkadot Asset Hub y RECC](docs/asset-hub-usdt-bridge.md)
- [Puente BNB: estado](docs/bridge-status.md)
- [Operación y seguridad](docs/operations-security.md)
- [Condiciones de uso](docs/terms-of-use.md)
- [Licencias y titularidad](LICENSING.md)
- [Política de marcas](TRADEMARK.md)
- [Ejemplos de desarrollo Apache-2.0](examples/README.md)

Las guías describen el estado observado de la red. Comprueba los datos del runtime y del explorador antes de firmar transacciones: los parámetros que guarda la cadena pueden cambiar.

## Visibilidad pública, licencias y derechos de uso

La publicación de repositorios, archivos, documentación o código fuente en plataformas públicas permite su consulta, pero no concede por sí sola derechos de uso, modificación, reproducción, distribución, comercialización ni sublicenciamiento. La visibilidad pública y los permisos de propiedad intelectual son independientes.

Cada componente se rige por la licencia que RECCNETWORK identifique expresamente para él. Los componentes de código abierto siguen los términos de su licencia; los componentes propietarios requieren autorización escrita para los permisos adicionales; los componentes de terceros conservan sus licencias y avisos originales. Una licencia específica de archivo prevalece para ese archivo, sin perjuicio de los derechos de terceros.

Consulta [LICENSING.md](LICENSING.md) para ver el alcance completo, las reglas para modificaciones autorizadas y el inventario de licencias. La licencia general de esta documentación y sus excepciones están en [LICENSE.md](LICENSE.md).
