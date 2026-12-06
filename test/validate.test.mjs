import test from 'node:test'; import assert from 'node:assert/strict'; import {validatePlan} from '../src/validate.mjs'; import {sample} from '../examples/sample.mjs';
test('synthetic example passes structural checks but needs human review',()=>{const r=validatePlan(sample); assert.equal(r.structurallyValid,true); assert.equal(r.requiresHumanReview,true);});
test('null is rejected',()=>assert.equal(validatePlan(null).structurallyValid,false));
test('missing health context is flagged',()=>{const p=structuredClone(sample);delete p.profile.healthContext;assert.ok(validatePlan(p).issues.some(x=>x.path==='profile.healthContext'));});
test('invalid sets and RIR are flagged',()=>{const p=structuredClone(sample);p.sessions[0].exercises[0].sets=0;p.sessions[0].exercises[0].rir=-1;assert.equal(validatePlan(p).issues.filter(x=>x.code==='RANGE').length,2);});
test('availability mismatch is flagged',()=>{const p=structuredClone(sample);p.profile.availableDays=1;p.sessions.push({...p.sessions[0],day:2});assert.ok(validatePlan(p).issues.some(x=>x.code==='SCHEDULE'));});
test('cannot claim approved status',()=>{const p=structuredClone(sample);p.status='approved';assert.ok(validatePlan(p).issues.some(x=>x.code==='DRAFT_ONLY'));});
test('malformed exercise and session handled',()=>{const p=structuredClone(sample);p.sessions.push(null);p.sessions[0].exercises.push(null);assert.equal(validatePlan(p).issues.filter(x=>x.code==='TYPE').length,2);});
