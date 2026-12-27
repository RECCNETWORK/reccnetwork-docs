<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# RECC Wallet y explorador

## RECC Wallet

Abre la aplicación oficial en [reccwallet.reccnetwork.com](https://reccwallet.reccnetwork.com/). La versión pública respondió correctamente por HTTPS en la comprobación del 26 de diciembre de 2026.

Confirma que el dominio sea correcto antes de iniciar sesión. Mantén privada la frase de recuperación, claves, contraseña y códigos de acceso. No los compartas con soporte, validadores, desarrolladores ni sitios enlazados. Revisa cada firma en pantalla y comprueba red, destinatario, activo y cantidad.

## Explorador

Abre [reccscan.reccnetwork.com](https://reccscan.reccnetwork.com/). El explorador permite consultar información pública de RECCNETWORK y enlaza las vistas de red y aplicaciones. El host respondió HTTP 200 en la comprobación del 26 de diciembre de 2026.

Para comprobar una transacción, busca su hash y confirma estado, bloque y finalización. Para consultar saldo, verifica que la dirección y el formato de activo correspondan a la red que tienes seleccionada.

## Conexión de RECC Wallet

RECC Wallet es la billetera descrita en esta guía. Usa el endpoint de red que publica la aplicación. Los parámetros públicos son:

```text
Network name: RECCNETWORK
RPC URL: https://revive.reccnetwork.com
Chain ID: 2007
Currency symbol: RTS
```

El RPC Substrate principal es `wss://substrate.reccnetwork.com`, con SS58 prefix `1985`. El endpoint alternativo es `wss://substrate2.reccnetwork.com`.

## Swaps y puente

El panel DEX no garantiza que exista liquidez para un par: confirma los pools activos antes de firmar un swap. El pago BNB de preventa está habilitado y el vault BNB acepta depósitos, pero Wallet todavía no ofrece retiros BNB desde RECC. Consulta [Estado del puente](bridge-status.md).
