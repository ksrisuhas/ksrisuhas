import { readFile, writeFile } from 'node:fs/promises'
import { setTimeout as wait } from 'node:timers/promises'

export const username = 'GV2023000519'

export function parseStats(payload) {
  const user = payload?.data?.matchedUser
  if (payload?.errors?.length || user?.username !== username) throw Error('Unexpected LeetCode profile')
  const rows = user.submitStatsGlobal.acSubmissionNum
  const [total, easy, medium, hard] = ['All','Easy','Medium','Hard'].map(label => {
    const count = rows.find(row => row.difficulty === label)?.count
    if (!Number.isSafeInteger(count) || count < 0) throw Error('Missing or invalid count for '+label)
    return count
  })
  if (total === 0 || total !== easy+medium+hard) throw Error('Incomplete LeetCode statistics')
  return {username,total,easy,medium,hard}
}

async function fetchStats() {
  const response = await fetch('https://leetcode.com/graphql/', {
    method: 'POST',
    headers: { 'Content-Type':'application/json', Referer:'https://leetcode.com/u/'+username+'/' },
    body: JSON.stringify({
      query: 'query Solves($username: String!) { matchedUser(username: $username) { username submitStatsGlobal { acSubmissionNum { difficulty count } } } }',
      variables: {username}
    }),
    signal: AbortSignal.timeout(12000),
  })
  if (!response.ok) throw Error('LeetCode returned HTTP '+response.status)
  return parseStats(await response.json())
}

export function renderReadme(text,stats) {
  const marker = /<!-- solves -->[\s\S]*?<!-- end solves -->/
  if (!marker.test(text)) throw Error('Missing LeetCode markers')
  return text.replace(marker,'<!-- solves -->['+stats.total+' LeetCode problems](https://leetcode.com/u/'+username+'/), including '+stats.hard+' Hard<!-- end solves -->')
}

if (import.meta.main) {
  let stats
  for(let attempt=1;attempt<=3;attempt++) {
    try { stats=await fetchStats(); break }
    catch (error) {
      if (attempt===3) throw error
      console.warn(error.message)
      await wait(4000*attempt)
    }
  }
  const next = renderReadme(await readFile('README.md','utf8'), stats)
  await writeFile('leetcode.json',JSON.stringify(stats)+'\n')
  await writeFile('README.md',next)
  console.log('Verified public counts', stats)
}
