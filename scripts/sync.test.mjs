import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseStats, renderReadme, username } from './sync.mjs'

const payload = (total,hard) => ({data:{matchedUser:{username,submitStatsGlobal:{acSubmissionNum:[
  {difficulty:'Medium',count:212},{difficulty:'Easy',count:223},{difficulty:'Hard',count:hard},{difficulty:'All',count:total}
]}}}})

test('a new unique solve updates the total, breakdown and marked README text',()=>{
  const before = 'a <!-- solves -->old<!-- end solves --> b'
  const stats = parseStats(payload(513,78))
  assert.deepEqual(stats, {username,total:513,easy:223,medium:212,hard:78})
  const next = renderReadme(before,stats)
  assert.match(next,/^a <!-- solves -->\[513 LeetCode problems\].+78 Hard<!-- end solves --> b$/)
  assert.equal(renderReadme(next,stats),next)
})
test('invalid responses cannot overwrite the last snapshot',()=>{
  for(const invalid of [null,{},payload(512,0),payload(513,'78'),payload(513,undefined),{...payload(513,78),errors:[{}]}]) {
    assert.throws(()=>parseStats(invalid))
  }
})
