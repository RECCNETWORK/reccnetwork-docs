<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# Qué es RECCNETWORK

RECCNETWORK es una red blockchain independiente construida con tecnología del Polkadot SDK. La red pública observada responde con el nombre `RECCNETWORK`, runtime `specVersion` 109 y parámetros de cuenta publicados en [Arquitectura](architecture.md).

La red combina consenso Aura para producir bloques y GRANDPA para finalizarlos. También ofrece una interfaz JSON-RPC de Revive con compatibilidad de métodos Ethereum y ejecución de contratos mediante PolkaVM.

## Servicios públicos

- [RECC Wallet](https://reccwallet.reccnetwork.com/) permite abrir la aplicación de billetera RECC.
- [RECC Explorer](https://reccscan.reccnetwork.com/) permite consultar la red y sus datos públicos.
- Los endpoints RPC están en [Arquitectura](architecture.md).

## Activos y servicios

RTS es el activo nativo usado por la red para saldos y comisiones. La propiedad pública de la red informa 10 decimales para la representación nativa. Si una integración usa el RPC EVM, interpreta las cantidades según el método consultado y confirma la conversión con la versión activa del runtime; no reutilices directamente unidades base Substrate como si fueran wei.

La disponibilidad de intercambios depende de los pools y de su liquidez. Un panel, una ruta de código o un ticker no garantizan que exista mercado ni precio disponible.

## Puentes

El puente BNB está en pausa. No envíes activos a una dirección o interfaz de puente hasta que RECCNETWORK publique que la ruta está activa y la documentación de operación esté actualizada. Consulta [Estado del puente BNB](bridge-status.md).
