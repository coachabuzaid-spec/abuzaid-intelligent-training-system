import test from 'node:test';
import assert from 'node:assert/strict';
import {validatePlan} from '../src/validate.mjs';
import {sample} from '../examples/sample.mjs';
test('sparse session arrays cannot bypass required checks',()=>{const p=structuredClone(sample);p.sessions=Array(1);assert.equal(validatePlan(p).structurallyValid,false)});
test('sparse exercise arrays cannot bypass required checks',()=>{const p=structuredClone(sample);p.sessions[0].exercises=Array(1);assert.equal(validatePlan(p).structurallyValid,false)});
test('sparse equipment arrays cannot bypass required checks',()=>{const p=structuredClone(sample);p.profile.equipment=Array(1);assert.equal(validatePlan(p).structurallyValid,false)});
test('unsafe integer set count rejected',()=>{const p=structuredClone(sample);p.sessions[0].exercises[0].sets=Number.MAX_SAFE_INTEGER+1;assert.equal(validatePlan(p).structurallyValid,false)});
test('malformed input never asserts clinical clearance',()=>{for(const p of [null,[],{},false])assert.equal(validatePlan(p).requiresHumanReview,true)});
