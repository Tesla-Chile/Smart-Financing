import {test} from 'node:test';
import assert from 'node:assert/strict';
import {promotions,monthlyFromCAE} from '../src/promotions.js';
import {conventional} from '../src/finance.js';
test('CAE estimates amortize principal using annual CAE divided by 12',()=>{let balance=26500000;const r=monthlyFromCAE(11.86);const payment=conventional(balance,r,60).payment;for(let m=0;m<60;m++)balance=balance*(1+r)-payment;assert.ok(Math.abs(balance)<.001);});
test('December promotions match the active display excluding Tanner and Forum',()=>{
 assert.deepEqual(promotions.map(p=>p.id),['consumer','bci','itau-legend','itau-black','itau-gold']);
 for(const offer of promotions){
  assert.ok(Number.isFinite(offer.cae));
  assert.equal(offer.until,'2026-12-31');
 }
});
