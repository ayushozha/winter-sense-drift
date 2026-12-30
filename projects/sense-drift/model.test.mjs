import test from "node:test"
import assert from "node:assert/strict"
import {solve} from './model.mjs'
test('group related contexts and retain counts',()=>{
 const d=solve('bank','1918 | river bank\n1950 | money bank\n2000 | deep river bank')
 assert.equal(d.keys.length,2)
 assert.equal(d.periods['2000'][0],1)
 assert.throws(()=>solve('bank','1900 | sky'))
})
