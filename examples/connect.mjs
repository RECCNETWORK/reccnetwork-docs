// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 RECCNETWORK. Licensed under Apache-2.0.
// RECCNETWORK®, RECC and associated marks are reserved trademarks.

import { ApiPromise, WsProvider } from '@polkadot/api';

const endpoint = process.env.RECC_RPC_WS ?? 'wss://substrate.reccnetwork.com';
const api = await ApiPromise.create({ provider: new WsProvider(endpoint) });

try {
  const [chain, genesis, finalized] = await Promise.all([
    api.rpc.system.chain(),
    api.rpc.chain.getBlockHash(0),
    api.rpc.chain.getFinalizedHead(),
  ]);

  console.log({
    chain: chain.toString(),
    genesis: genesis.toHex(),
    specVersion: api.runtimeVersion.specVersion.toString(),
    finalizedHead: finalized.toHex(),
  });
} finally {
  await api.disconnect();
}
