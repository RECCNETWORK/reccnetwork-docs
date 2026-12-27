<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. This documentation is licensed CC BY 4.0; marks are reserved separately.
-->

# Puente USDt de Polkadot Asset Hub y RECC

Esta guía cubre exclusivamente la ruta **Polkadot Asset Hub ↔ RECC**. No describe el puente BNB. Consulta por separado el [estado del puente BNB Smart Chain](bridge-status.md).

## Estado comprobado

La captura del runtime RECC del 26 de diciembre de 2026, bloque 137109 (V109), registró habilitada la ruta Polkadot Asset Hub. RECCNETWORK ya está en V110 y el pago Asset Hub de la preventa está habilitado. La metadata de Asset Hub identifica el activo 1984 como Tether USD, símbolo USDt y 6 decimales; la ruta RECC lo vincula con el activo local 2, wUSDT, también con 6 decimales. Vuelve a comprobar el estado de los servicios antes de una transferencia puente.

Esto describe el estado observado, que puede cambiar. Antes de enviar fondos, confirma la ruta y los datos del activo en una cartera compatible y verifica que el observer y el runtime sigan disponibles. Una ruta habilitada no garantiza que una operación individual ya se haya completado.

## Redes y activo

| Dirección | Activo de origen | Activo que se recibe |
|---|---|---|
| Polkadot Asset Hub → RECC | Asset ID 1984, Tether USD (USDt), 6 decimales | Asset ID local 2, wUSDT, 6 decimales |
| RECC → Polkadot Asset Hub | Asset ID local 2, wUSDT, 6 decimales | Asset ID 1984, Tether USD (USDt), 6 decimales |

USDt de Asset Hub es un activo nativo identificado por Asset ID 1984; esta ruta no usa una dirección de contrato ERC-20. En RECC, wUSDT es la representación local respaldada por los USDt mantenidos en custodia. No confundas este activo con el token propuesto para BNB.

## Depósito de Asset Hub a RECC

1. En la cartera, selecciona Polkadot Asset Hub y confirma que el activo sea USDt, Asset ID 1984, con 6 decimales.
2. Envía USDt a la cuenta de custodia multisig de Asset Hub: <code>16GbTckSDT889Qc3i94rKTM6bZjMSQD62bfruh1zbue6o9YH</code>. Comprueba la dirección completa en la cartera antes de firmar.
3. Para esta ruta, el destinatario en RECC es el mismo AccountId de 32 bytes que envía desde Asset Hub. Usa la misma cuenta en ambas redes; no se documenta un destinatario RECC distinto para el depósito.
4. Paga la comisión de red de Asset Hub en un activo de esa red. La comisión de red es independiente de la tarifa del puente.
5. Espera la finalización de la transferencia en Asset Hub y después la llamada de crédito en RECC. La transferencia al custodio no significa que wUSDT ya esté acreditado.

El observer identifica transferencias finalizadas del Asset ID 1984 hacia custodia. El flujo valida la operación y registra el crédito en RECC mediante el evento DepositCredited. La cuenta recibirá el neto después de la tarifa del puente.

## Retiro de RECC a Asset Hub

1. En RECC, selecciona el activo local wUSDT, Asset ID 2, y confirma que la ruta de destino sea Polkadot Asset Hub.
2. Indica el monto bruto y la cuenta de destino de Asset Hub. Verifica cuidadosamente el AccountId antes de firmar.
3. La solicitud se registra en RECC mediante la llamada reccBridge.request_withdrawal con destino Polkadot Asset Hub, activo local 2, dirección de destino y monto bruto.
4. Paga la comisión de red de RECC en RTS. Esa comisión se suma por separado a la tarifa del puente.
5. Espera la finalización de WithdrawalRequested en RECC y luego la transferencia del neto desde custodia a la cuenta de Asset Hub. El movimiento de salida requiere el umbral multisig 3 de 5 en Asset Hub.
6. Da por completado el retiro solo cuando la transferencia USDt de Asset Hub haya finalizado. La solicitud finalizada en RECC por sí sola no prueba que el destino haya recibido USDt.

No envíes manualmente una transferencia adicional desde la multisig para “acelerar” una solicitud. El relayer procesa la solicitud identificada y protege la ejecución frente a duplicados.

## Tarifa del puente

La tarifa observada para la ruta es **0,30% del monto bruto**, tanto en entrada como en salida. El cálculo se refleja en los campos gross, fee y net de los eventos del runtime. El resultado se expresa en unidades mínimas del activo; la cartera y el evento finalizado muestran el valor exacto aplicado.

Ejemplo de una entrada finalizada registrada por el bridge:

| Concepto | Unidades mínimas | USDt |
|---|---:|---:|
| Bruto | 5.092.126 | 5,092126 |
| Tarifa observada | 15.276 | 0,015276 |
| Neto acreditado | 5.076.850 | 5,076850 |

La tarifa corresponde al puente; las tarifas de transacción de Asset Hub y RECC son cargos de red separados. No uses el ejemplo como una cotización: revisa los valores de la operación concreta y el evento finalizado.

## Finalidad y estados de una operación

No hay un número fijo de confirmaciones que esta guía prometa. El observer procesa bloques finalizados de Asset Hub y RECC. Espera la finalidad de la cadena de origen y luego la confirmación final del movimiento en destino.

Para el ingreso, una transferencia finalizada de Asset Hub todavía debe superar la validación del bridge y obtener el umbral configurado de 3 de 5 firmas guardianas antes del crédito en RECC. Para la salida, el umbral 3 de 5 autoriza la transferencia de custodia en Asset Hub. Ninguno de esos umbrales es una cantidad de confirmaciones de bloque.

El pipeline puede registrar estados internos como:

- <code>observed</code>: se detectó el evento.
- <code>finalized</code>: la cadena de origen finalizó el bloque.
- <code>awaiting_signatures</code> o <code>ready</code>: la operación espera validación o está lista para enviarse.
- <code>submitted</code>: la transacción de destino fue enviada.
- <code>confirmed</code> o <code>completed</code>: la transacción de destino finalizó y se verificó.
- <code>failed</code>, <code>rejected</code> o <code>reorged</code>: la operación requiere revisión; no la repitas automáticamente.

Una operación de entrada se completa cuando RECC registra DepositCredited. Una operación de salida se completa cuando la transferencia USDt de Asset Hub finaliza y se verifica.

## Si una operación queda pendiente o falla

- Si la transacción de origen no finalizó o fue rechazada, no se considera un depósito ni un retiro completado. Revisa el resultado y la comisión en esa cadena.
- Si el depósito de Asset Hub finalizó pero wUSDT aún no aparece, confirma el Asset ID 1984, la dirección de custodia y la cuenta emisora. Guarda el hash de la transacción y su bloque; no vuelvas a enviar el depósito mientras se revisa el evento.
- Si WithdrawalRequested finalizó en RECC pero USDt aún no aparece en Asset Hub, no crees otra solicitud: podría generar una segunda operación con otro cargo. Guarda el hash de RECC y verifica la cuenta destino y el estado de la transferencia de Asset Hub.
- Si el estado aparece como fallido, rechazado o reorged, conserva los hashes de origen y destino, el bloque, el monto bruto y el activo. Contacta a RECCNETWORK por un canal oficial y comparte solo datos públicos de la transacción.
- Nunca compartas seeds, claves privadas, archivos de keystore, contraseñas ni tokens de acceso.

