<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# Guía para desarrolladores

## Conectar una aplicación

Usa el RPC Substrate para consultar bloques, estado y metadatos del runtime:

```js
import { ApiPromise, WsProvider } from '@polkadot/api';

const provider = new WsProvider('wss://substrate.reccnetwork.com');
const api = await ApiPromise.create({ provider });

console.log('Red:', (await api.rpc.system.chain()).toString());
console.log('Runtime:', api.runtimeVersion.specVersion.toString());
console.log('Finalizado:', (await api.rpc.chain.getFinalizedHead()).toHex());

await api.disconnect();
```

El segundo endpoint Substrate es `wss://substrate2.reccnetwork.com` y puede usarse como alternativa. Verifica el nombre de red, el hash de génesis y la versión de runtime al iniciar una integración.

## RPC compatible con Ethereum

Configura un cliente Ethereum con:

```text
Network: RECCNETWORK
RPC URL: https://revive.reccnetwork.com
Chain ID: 2007
Currency symbol: RTS
```

`eth_chainId` respondió `0x7d7` en la comprobación pública del 26 de diciembre de 2026. El RPC permite consultar datos y enviar transacciones compatibles; confirma primero que el contrato objetivo fue compilado para Revive/PolkaVM.

## Cuentas y unidades

- Las cuentas nativas usan direcciones Substrate codificadas con prefijo SS58 `1985`.
- Las direcciones EVM son direcciones H160; no son alias de una dirección SS58.
- El activo nativo RTS tiene 10 decimales en Substrate. Confirma el factor de conversión nativo/EVM con el runtime activo antes de hacer cálculos o mostrar importes. No asumas que una unidad base Substrate equivale a un wei.
- No derives, publiques ni solicites claves privadas o frases semilla para conectar una dApp. La aplicación debe pedir firma al usuario desde su billetera.

## Buenas prácticas de integración

1. Consulta los metadatos del runtime activo; evita asumir que la interfaz de pallets o sus constantes permanecerán iguales.
2. Muestra siempre la red y el Chain ID antes de solicitar una firma.
3. Comprueba destinatario, activo, cantidad, comisión y calldata antes de enviar una transacción.
4. Usa `getFinalizedHead` para marcar lecturas finalizadas y distingue finalización de inclusión en un bloque reciente.
5. Maneja desconexiones y cambia al RPC alternativo sin repetir una transacción firmada a ciegas.
6. No muestres una cotización como precio de mercado si no hay un pool con reservas verificables.

## Repositorios y licencias

Este repositorio publica documentación bajo CC BY 4.0 y un [ejemplo Apache-2.0](../examples/connect.mjs). La visibilidad pública de las guías no significa que todo el código propio de RECCNETWORK tenga licencia abierta. Revisa [licencias y titularidad](../LICENSING.md) antes de copiar una herramienta, una aplicación o código derivado del Polkadot SDK.
