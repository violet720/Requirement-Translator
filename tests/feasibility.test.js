const test=require('node:test');const assert=require('node:assert/strict');const F=require('../src/feasibility.js');
test('NPI checks and audit risk',()=>{const a=F.analyze(F.cases[0].text);assert.equal(a.manufacturing,true);assert.equal(a.checks.length,7);assert.ok(a.flags.some(x=>x.includes('資格')));});
test('generic login remains generic',()=>assert.equal(F.analyze('會員登入快一點').manufacturing,false));
test('manual context and empty input',()=>{assert.equal(F.analyze('100套',true).checks.length,7);assert.equal(F.analyze('',true).checks.length,0);});
test('confirmation requires evidence and no blockers',()=>{assert.equal(F.assessment([{status:'confirmed',evidence:' '}]).ready,false);assert.equal(F.assessment([{status:'blocked',evidence:'record'}]).ready,false);assert.equal(F.assessment([{status:'confirmed',evidence:'record'}]).ready,true);assert.equal(F.assessment([]).ready,false);});
