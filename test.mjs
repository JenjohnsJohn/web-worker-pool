import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
let active=0,peak=0;
async function task(n){peak=Math.max(peak,++active);await Promise.resolve();active--;return n*n}
assert.deepEqual(await api.dispatch([task,task],[1,2,3]),[1,4,9]);
assert.equal(peak,2);await assert.rejects(api.dispatch([],[]));
