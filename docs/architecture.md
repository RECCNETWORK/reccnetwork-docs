<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# Arquitectura y parámetros de red

## Datos comprobados

Comprobación de endpoints públicos realizada el 27 de diciembre de 2026. Ambos endpoints informaron el mismo hash de génesis y el código runtime activo V110.

| Propiedad | Valor |
|---|---|
| Nombre devuelto por la cadena | `RECCNETWORK` |
| Runtime (`specVersion`) | `110` |
| Prefijo de dirección Substrate (SS58) | `1985` |
| Símbolo nativo | `RTS` |
| Decimales nativos | `10` |
| Chain ID del endpoint compatible con Ethereum | `2007` (`0x7d7`) |
| RPC Substrate primario | `wss://substrate.reccnetwork.com` |
| RPC Substrate alternativo | `wss://substrate2.reccnetwork.com` |
| RPC Revive/Ethereum | `https://revive.reccnetwork.com` |

Los dos RPC Substrate respondieron con el mismo hash de génesis `0xb2fcd91f3a771dfe516305a6550b2d057df5e5a044c496c2fe9179881271cf6d` y `specVersion 110`. El `:code` activo coincide en SHA-256 con `reccnetwork-runtime-v110-presale.compact.compressed.wasm` (`caf9c903713ba87bfae68a534d1a1996c4c54c6e05c7ff43a246cded04c39fe2`). El RPC Ethereum mantiene Chain ID `0x7d7`.

## Consenso y ejecución

- **Aura** propone y produce bloques.
- **GRANDPA** finaliza bloques.
- **Revive y PolkaVM** procesan contratos de la ruta compatible con Ethereum. Compatibilidad JSON-RPC no implica que un contrato EVM convencional se ejecute sin cambios: el artefacto debe ser compatible con PolkaVM.
- **RTS** es la moneda nativa de la red. El formato de cuenta Substrate usa SS58; las direcciones EVM son otro formato y no deben confundirse con direcciones SS58.

El runtime y sus constantes pueden evolucionar mediante actualizaciones de red. Para una integración, lee los metadatos actuales del RPC y no hardcodees parámetros de staking, tarifas o pallets basándote únicamente en esta tabla.

## URLs

- [RECC Wallet](https://reccwallet.reccnetwork.com/)
- [Explorador RECC](https://reccscan.reccnetwork.com/)
- [Guía para desarrolladores](developers.md)
- [Puente BNB: estado](bridge-status.md)
- [Preventa RTS y runtime v110](presale-rts.md)
