# RECC Wallet y explorador

## RECC Wallet

Abre la aplicación oficial en [reccwallet.reccnetwork.com](https://reccwallet.reccnetwork.com/). La versión pública respondió correctamente por HTTPS en la comprobación del 26 de diciembre de 2026.

Confirma que el dominio sea correcto antes de iniciar sesión. Mantén privada la frase de recuperación, claves, contraseña y códigos de acceso. No los compartas con soporte, validadores, desarrolladores ni sitios enlazados. Revisa cada firma en pantalla y comprueba red, destinatario, activo y cantidad.

## Explorador

Abre [reccscan.reccnetwork.com](https://reccscan.reccnetwork.com/). El explorador permite consultar información pública de RECCNETWORK y enlaza las vistas de red y aplicaciones. El host respondió HTTP 200 en la comprobación del 26 de diciembre de 2026.

Para comprobar una transacción, busca su hash y confirma estado, bloque y finalización. Para consultar saldo, verifica que la dirección y el formato de activo correspondan a la red que tienes seleccionada.

## Añadir RECCNETWORK a una billetera compatible

Para una billetera EVM compatible, usa estos datos:

```text
Network name: RECCNETWORK
RPC URL: https://revive.reccnetwork.com
Chain ID: 2007
Currency symbol: RTS
```

Para una billetera Substrate compatible, usa `wss://substrate.reccnetwork.com` y verifica SS58 prefix `1985`. Si falla, prueba el endpoint alternativo `wss://substrate2.reccnetwork.com`.

## Swaps y puente

El panel DEX no garantiza que exista liquidez para un par: confirma los pools activos antes de firmar un swap. El puente BNB está en pausa; no deposites activos en una ruta BNB. Consulta [Estado del puente](bridge-status.md).
