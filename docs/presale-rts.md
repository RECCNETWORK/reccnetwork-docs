<!--
SPDX-License-Identifier: CC-BY-4.0
Copyright (c) 2026 RECCNETWORK®. RECCNETWORK® — Blockchain Infrastructure & Ecosystem. This documentation is licensed CC BY 4.0; RECCNETWORK®, RECC, the logo and visual identity are reserved marks.
-->

# Preventa RTS y runtime v110

## Estado actual

El runtime RECC v110 está activo y la preventa RTS está iniciada. Los medios de pago USDT de Asset Hub y BNB Smart Chain están habilitados en el pallet de preventa. El escrow de preventa es `rT1yCvinLgHAvUcC6B68G5Zet3p3kF5BSw7QY5vXfyB881Dzf`; la lectura de saldo confirmada corresponde a 50.000.000 RTS para los cinco lotes.

El estado de ventas e indexación puede cambiar con nuevos bloques. Consulta el panel de preventa de RECC Wallet para las cifras en vivo.

## Calendario

- Cinco lotes consecutivos de 60 días cada uno: 300 días de preventa.
- Inicio on-chain: 27 de diciembre de 2026, 12:14:42 UTC.
- Fin del periodo de venta: 23 de octubre de 2027, 12:14:42 UTC.
- Liberaciones: comienzan el día 301 y cubren 300 días, hasta el 18 de agosto de 2028, 12:14:42 UTC.
- La regla de vesting toma el saldo bloqueado al inicio del día 301 como base, libera 10% de esa base cada 30 días y liquida el remanente en el décimo ciclo.

Los lotes contienen 10.000.000 RTS cada uno, con precios sucesivos de 0,04, 0,08, 0,12, 0,16 y 0,20 USDT por RTS.

## Artefacto v110

El artefacto compacto y comprimido usado para la actualización es `reccnetwork-runtime-v110-presale.compact.compressed.wasm` (1.347.683 bytes; SHA-256 `caf9c903713ba87bfae68a534d1a1996c4c54c6e05c7ff43a246cded04c39fe2`). La cadena activa informa runtime v110.

## Alcance del pago BNB

Que el pago BNB esté habilitado en el pallet de preventa no significa que el puente BNB completo tenga retiros disponibles. Consulta [Estado del puente BNB Smart Chain](bridge-status.md): los retiros BNB desde RECC no están disponibles en RECC Wallet.
