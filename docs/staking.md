<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. This documentation is licensed CC BY 4.0; marks are reserved separately.
-->

# Staking y delegación de RTS

Esta guía describe el staking nativo RECCNETWORK. Los parámetros de runtime y estado pueden cambiar. Consulta la cadena antes de firmar cada operación.

## Captura de runtime

Captura histórica del RPC público Substrate del 26 de diciembre de 2026, bloque 137004 (hash 0x247ab4325a1e5afd944ce254e6a6210d07bd5aa75c2f7e18b26299222a6e32b7), runtime V109. La red ya está en V110; trata los valores tabulados como referencia histórica y vuelve a consultar cada parámetro on-chain antes de firmar.

| Parámetro observado | Valor en el bloque 137004 | Ubicación on-chain para volver a consultar |
|---|---:|---|
| Mínimo activo para nominar | 10 RTS | Staking.MinNominatorBond |
| Mínimo activo para validar | 50,000 RTS | Staking.MinValidatorBond |
| Comisión mínima permitida | 20% | Staking.MinCommission |
| Desbloqueo | 28 eras | constante Staking.BondingDuration |
| Sesiones por era | 6 | constante Staking.SessionsPerEra |
| Aplazamiento de slashes | 27 eras | constante Staking.SlashDeferDuration |
| Objetivo de validadores | 600 | Staking.ValidatorCount |
| Máximo del conjunto de validadores | 600 | constante Staking.MaxValidatorSet |
| Asignación DAP a recompensas de staking | 20% del presupuesto DAP | Dap.BudgetAllocation, clave staking-rewards |
| Asignación DAP al incentivo de validadores | 20% del presupuesto DAP | Dap.BudgetAllocation, clave validator-incentive |

Estos son valores de una captura, no garantías permanentes. Las eras no se convierten a días en esta guía. El aplazamiento de slashes es una regla distinta del periodo de desbloqueo.

## Vincular RTS para nominar

Delegar en staking nativo se hace vinculando saldo desde tu propia cuenta y nominando validadores. No se envía RTS a la cuenta del validador. El saldo vinculado queda sujeto a las reglas de staking, incluidas las de slashing aplicables a la exposición.

1. Conecta una cartera compatible al endpoint oficial de Substrate. Confirma la red RECCNETWORK, símbolo RTS y runtime activo.
2. Lee el mínimo vigente y deja saldo líquido para pagar las comisiones de red.
3. Revisa la dirección, estado, comisión individual y aceptación de nominaciones del validador.
4. Firma Staking.bond con el monto y el destino de recompensas (payee). El destino se puede cambiar con Staking.set_payee.
5. Comprueba que la transacción finalizó y que la vinculación aparece en la cuenta.
6. Para aumentar una vinculación existente, la metadata actual también expone Staking.bond_extra.

El mínimo observado para nominar fue 10 RTS activos. El valor vigente se obtiene de Staking.MinNominatorBond y puede cambiar.

## Nominar y cambiar validador

1. Elige un validador que acepte nominaciones y revisa su comisión on-chain.
2. Firma Staking.nominate con los objetivos admitidos por la cartera y el runtime.
3. Comprueba la finalización y verifica el estado de nominaciones.
4. Para cambiar los objetivos, firma otra llamada Staking.nominate con la lista actualizada y comprueba el estado finalizado.

La nominación es una preferencia para la elección; no garantiza que el validador entre en el conjunto activo ni que genere recompensas. El runtime expone ElectionProviderMultiPhase. El objetivo y el máximo observados fueron 600; la elección y el conjunto activo son dinámicos.

## Registrar una cuenta como validador

La cuenta de staking y las claves de sesión tienen funciones distintas. No publiques ni compartas el material secreto que controla las claves.

1. Prepara el cliente oficial Linux x86_64 compatible con V110, publicado en [reccnetwork-node](https://github.com/RECCNETWORK/reccnetwork-node/releases/latest). Verifica los hashes y consulta [Instalar y operar un nodo](run-node.md); la guía documenta que aún falta una multiaddr pública de bootnode.
2. Genera las claves de sesión con el procedimiento del cliente oficial cuando esa versión esté publicada. Mantén las claves privadas en el host protegido.
3. Registra las claves públicas mediante Session.set_keys desde la cuenta correspondiente. No copies valores de claves de ejemplos ni de otras cuentas.
4. Vincula al menos el mínimo vigente con Staking.bond. En el bloque de referencia era 50,000 RTS.
5. Firma Staking.validate con las preferencias del validador. La comisión debe cumplir el mínimo vigente de Staking.MinCommission.
6. Comprueba la finalización y luego verifica si la cuenta está en el conjunto activo de Session.Validators. Registrar claves e intención no garantiza elección inmediata.

## Salir, desbloquear y retirar

1. Si validas o nominas, firma Staking.chill cuando corresponda y comprueba que la llamada finalizó.
2. Firma Staking.unbond por la cantidad a desbloquear. Esto inicia la espera; no transfiere el saldo inmediatamente al disponible.
3. Espera el periodo vigente de Staking.BondingDuration. En la captura eran 28 eras.
4. Cuando la cartera indique que el saldo está desbloqueado, firma Staking.withdraw_unbonded y verifica el saldo disponible.
5. Atiende avisos de slashing y confirma el estado de la cuenta antes de considerar completada la salida.

La llamada withdraw_unbonded incluye un parámetro de spans de slashing. Usa una cartera compatible para construirlo; no adivines el valor ni copies uno de otra versión. El máximo observado de chunks de desbloqueo fue 32 y también puede cambiar.

## Recompensas y comisiones

La metadata del runtime expone Staking.payout_stakers y Staking.payout_stakers_by_page para solicitar pagos asociados a una era y un validador. Usa la cartera para ver qué eras y páginas son pagables. En el bloque de referencia, Dap.BudgetAllocation destinaba 20% del presupuesto DAP a staking-rewards. Esta asignación no es un APR ni determina por sí sola el pago de una cuenta.

El mínimo de comisión observado fue 20%, pero cada validador publica sus propias preferencias y puede fijar una comisión superior. Revisa el valor individual antes de nominar. El pago depende del estado de staking y de la exposición reconocida en la elección; no se garantiza rendimiento fijo ni recompensa por estar nominado. El incentivo presupuestado para validadores es una categoría separada y no es una recompensa garantizada para cada nominador.

## Verificar valores vigentes

Antes de vincular, nominar, validar o retirar, vuelve a consultar:

- state_getRuntimeVersion y system_properties.
- Staking.MinNominatorBond, Staking.MinValidatorBond y Staking.MinCommission.
- Staking.BondingDuration, Staking.SessionsPerEra, Staking.SlashDeferDuration y Staking.MaxValidatorSet.
- Staking.ValidatorCount, preferencias individuales en Staking.Validators y conjunto activo en Session.Validators.
- Dap.BudgetAllocation y eras/páginas que la cartera indique como pagables.

La consulta pública del runtime no requiere credenciales. Firma operaciones solo desde una cartera confiable. No pegues seeds, claves privadas, tokens ni keystores en RPC, documentación, incidencias o repositorios.
