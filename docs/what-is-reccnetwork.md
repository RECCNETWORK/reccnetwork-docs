# Qué es RECCNETWORK

RECCNETWORK es una red blockchain independiente construida con tecnología del Polkadot SDK. La red pública observada responde con el nombre `RECCNETWORK`, runtime `specVersion` 109 y parámetros de cuenta publicados en [Arquitectura](architecture.md).

La red combina consenso Aura para producir bloques y GRANDPA para finalizarlos. También ofrece una interfaz JSON-RPC de Revive con compatibilidad de métodos Ethereum y ejecución de contratos mediante PolkaVM.

## Servicios públicos

- [RECC Wallet](https://reccwallet.reccnetwork.com/) permite abrir la aplicación de billetera RECC.
- [RECC Explorer](https://reccscan.reccnetwork.com/) permite consultar la red y sus datos públicos.
- Los endpoints RPC están en [Arquitectura](architecture.md).

## Activos y servicios

RTS es el activo nativo usado por la red para saldos y comisiones. La cantidad de decimales depende de la interfaz: 10 en la representación nativa y formato Ethereum en el RPC compatible con EVM.

La disponibilidad de intercambios depende de los pools y de su liquidez. Un panel, una ruta de código o un ticker no garantizan que exista mercado ni precio disponible.

## Puentes

El puente BNB está en pausa. No envíes activos a una dirección o interfaz de puente hasta que RECCNETWORK publique que la ruta está activa y la documentación de operación esté actualizada. Consulta [Estado del puente BNB](bridge-status.md).
