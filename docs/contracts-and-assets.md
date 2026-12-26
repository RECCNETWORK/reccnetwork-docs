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

## Activo nativo

RTS es el activo nativo. Su formato de Substrate usa 10 decimales y SS58 prefix `1985`. El RPC EVM expone cantidades en el formato de Ethereum; verifica el factor de conversión entre unidades nativas y EVM antes de calcular o presentar saldos. Las direcciones SS58 y EVM son formatos distintos.

## Otros activos y DEX

La presencia de un activo en una interfaz no es una garantía de liquidez, respaldo o valor de mercado. Antes de operar, verifica el identificador de activo, sus decimales, el saldo, la ruta de conversión y las reservas de un pool en el runtime/explorador.

La disponibilidad de un swap requiere un pool existente con liquidez suficiente. Si no aparece un pool utilizable, no hay una operación de intercambio disponible para ese par.

## Licenciamiento

La licencia del cliente, runtime, contrato, aplicación y dependencias se determina por componente. Revisa [Licencias y titularidad](../LICENSING.md) antes de reutilizar código, artefactos o marcas.
