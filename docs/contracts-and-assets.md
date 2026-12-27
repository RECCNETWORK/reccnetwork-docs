<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# Contratos y activos

## Contratos inteligentes

La red expone Revive y métodos JSON-RPC compatibles con Ethereum mediante `https://revive.reccnetwork.com`, Chain ID `2007`. Revive ejecuta contratos en PolkaVM. Por ello, no des por hecho que cualquier bytecode EVM existente o cualquier herramienta de despliegue Ethereum funcionará sin adaptar y verificar el artefacto para la toolchain de Revive.

Antes de desplegar:

1. Confirma Chain ID `2007` y la red `RECCNETWORK` en el cliente.
2. Compila el contrato para la versión de Revive/PolkaVM compatible con el runtime activo.
3. Revisa artefacto, constructor, permisos, direcciones y llamadas que firmará la billetera.
4. Estima gas y conserva el resultado de compilación y la versión de herramientas.
5. Verifica el código y los eventos del contrato después de la inclusión y finalización.

No publiques seeds, claves de despliegue, contraseñas ni archivos `.env` reales en un repositorio o sistema de CI.

## RTS — activo nativo de RECCNETWORK

RTS es el activo nativo de RECCNETWORK. El runtime activo informa símbolo `RTS`, 10 decimales y SS58 prefix `1985`. RTS paga las comisiones de las operaciones nativas y el gas de ejecución y despliegue de contratos en Revive. El costo exacto depende de la operación y de los parámetros vigentes; comprueba la estimación de la cartera antes de firmar. Las direcciones SS58 y EVM son formatos distintos.

### Emisión y parámetros monetarios observados

Captura histórica del RPC público del 26 de diciembre de 2026, bloque 137415, runtime `specVersion 109`. La red ahora está en V110; esta captura no certifica que los valores de emisión y asignación sigan iguales. Vuelve a leer el runtime actual antes de basarte en ellos.

| Parámetro | Valor observado |
|---|---:|
| Emisión por bloque | 3 RTS |
| Emisión total en el bloque 137415 | 12,000,412,245.002 RTS |
| Decimales | 10 |
| Tope máximo de suministro | No aparece un límite máximo en la metadata/configuración pública consultada |

La emisión de 3 RTS por bloque se comprobó comparando el almacenamiento de emisión total entre los bloques 136415 y 137415: el aumento fue de 3,000 RTS en 1,000 bloques. La cifra de emisión total es una captura, no una cantidad de suministro circulante. No la presentes como dato actual sin volver a consultarla.

En el estado `Dap.BudgetAllocation` de ese runtime, el presupuesto de emisión estaba distribuido así:

| Destino DAP | Porcentaje observado |
|---|---:|
| Reserva (`buffer`) | 30% |
| Cuenta del fundador (`founder`) | 30% |
| Recompensas de staking (`staking-rewards`) | 20% |
| Incentivos de validadores (`validator-incentives`) | 20% |

Esos porcentajes se aplican al presupuesto DAP, no al suministro total. La configuración puede cambiar; vuelve a consultar `Dap.BudgetAllocation` para el estado vigente.

### Comisiones y quemas

Las comisiones de red se pagan en RTS y su importe no es una tarifa fija por transacción. No se identificó en la metadata consultada una tasa automática de quema de comisiones. El runtime expone la llamada privilegiada `Dap.burn`, que quema RTS de una cuenta bajo autorización Root/Sudo. La existencia de esa llamada no demuestra que se haya ejecutado una quema.

### Staking y recompensas

RTS se puede vincular al staking nativo y usar para nominar validadores o registrar una cuenta validadora. En el bloque consultado, el DAP asignaba 20% de su presupuesto a recompensas de staking. Esa proporción no es un APR ni garantiza una recompensa individual. Revisa [Staking y delegación de RTS](staking.md) para el flujo y los parámetros que deben volver a consultarse antes de operar.

## RECC — token planificado

RECC se proyecta como un token separado del activo nativo RTS. Su contrato o registro de activo, distribución y calendario de liberación todavía están pendientes de implementación y publicación.

### Diseño anunciado, aún no implementado

- **Función prevista:** activo de reserva económica para el ecosistema RECCNETWORK, con una intención de uso como reserva de valor inspirada en Bitcoin. La comparación describe el propósito planteado; no implica equivalencia técnica, paridad ni garantía de valor.
- **Suministro objetivo:** 42,000,000 RECC, previsto como suministro fijo. Hasta que se publique el contrato o mecanismo de emisión, esa cantidad no está impuesta on-chain.
- **Venta anticipada:** se plantea asignar 10,000,000 RECC a una venta anticipada. No hay aquí un contrato de venta ni instrucciones para enviar fondos.
- **Distribución restante:** se prevé reservar una parte para la red y liberar el resto mediante un vesting de 40 años. El porcentaje de cada parte, los beneficiarios, las fechas, la cadencia y las reglas de vesting se publicarán después.
- **Uso previsto:** compra, venta y tenencia (holding), sujeto a la publicación del token, sus mecanismos y los mercados compatibles. No se afirma que hoy exista liquidez o una operación disponible.

### Identificador y diferencia frente a RTS

Todavía no hay una dirección de contrato, identificador de activo ni suministro RECC verificable en cadena. No confundas el nombre futuro RECC con el símbolo nativo RTS, ni con los activos puenteados `wUSDT`.

| | RTS | RECC |
|---|---|---|
| Estado | Activo nativo existente en RECCNETWORK | Diseño anunciado; contrato/distribución pendientes |
| Identificador actual | Símbolo de runtime `RTS` | Ningún contrato o ID de activo publicado |
| Función | Comisiones, gas, staking y operación de la red | Reserva económica prevista y activo para compra, venta y tenencia |
| Suministro | Emisión de runtime; no se identificó un tope máximo en la configuración consultada | Objetivo anunciado de 42 millones fijos, aún no impuesto por código |



## Otros activos y DEX

La presencia de un activo en una interfaz no es una garantía de liquidez, respaldo o valor de mercado. Antes de operar, verifica el identificador de activo, sus decimales, el saldo, la ruta de conversión y las reservas de un pool en el runtime/explorador.

La disponibilidad de un swap requiere un pool existente con liquidez suficiente. Si no aparece un pool utilizable, no hay una operación de intercambio disponible para ese par.

## Licenciamiento

La licencia del cliente, runtime, contrato, aplicación y dependencias se determina por componente. Revisa [Licencias y titularidad](../LICENSING.md) antes de reutilizar código, artefactos o marcas.
