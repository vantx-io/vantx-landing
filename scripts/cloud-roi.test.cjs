const {test}=require('node:test');const assert=require('node:assert/strict');const {calculate}=require('../landing/js/cloud-roi.js');
const base={spend:30000,eligible:60,opportunity:20,realization:80,investment:10000,ongoing:500};
test('default scenario',()=>{const r=calculate(base);assert.ok(Math.abs(r.gross-2880)<1e-8);assert.ok(Math.abs(r.net-2380)<1e-8);assert.ok(Math.abs(r.year-18560)<1e-8);assert.ok(Math.abs(r.roi-116)<1e-8);assert.ok(Math.abs(r.payback-10000/2380)<1e-8)});
test('negative benefit never claims payback',()=>{const r=calculate({...base,opportunity:0});assert.equal(r.net,-500);assert.equal(r.payback,null);assert.equal(r.year,-16000)});
test('zero cost produces no ROI ratio',()=>{assert.equal(calculate({...base,investment:0,ongoing:0}).roi,null)});
test('invalid assumptions rejected',()=>{assert.throws(()=>calculate({...base,eligible:101}),RangeError);assert.throws(()=>calculate({...base,spend:NaN}),RangeError)});
