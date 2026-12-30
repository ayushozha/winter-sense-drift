export const colors=['#b13450','#edbd45','#4d89a0','#456145','#9151ad','#8c533c']
export function solve(target,input){
 const word=target.trim().toLowerCase()
 if(!word)throw Error('Enter a target word.')
 const rows=input.trim().split('\n').filter(Boolean).map(line=>{
  const [period,sentence]=line.split('|').map(s=>s.trim())
  const words=sentence?.toLowerCase().match(/\p{L}+/gu)||[]
  if(!/^\d{4}$/.test(period)||!words.includes(word))throw Error('Each year needs a line containing the target.')
  return {period,words:new Set(words.filter(w=>w!==word&&w.length>2&&!['the','and','for','from','that','with'].includes(w)))}
 }).sort((a,b)=>a.period.localeCompare(b.period))
 if(!rows.length||rows.length>250)throw Error('Use 1–250 rows.')
 const groups=[],periods={}
 for(const {period,words} of rows){
  let best=-1,score=0
  groups.forEach((group,i)=>{
    const sim=[...words].filter(t=>group.has(t)).length/Math.max(1,Math.sqrt(words.size*group.size))
    if(sim>score){best=i;score=sim}
  })
  if(score<.2){best=groups.length;groups.push(new Set())}
  if(groups.length>6)throw Error('More than six clusters. Use a narrower set of usages.')
  for(const w of words)groups[best].add(w)
  const counts=periods[period]??=Array(6).fill(0)
  counts[best]++
 }
 return {title:groups.length+' context groups',periods,keys:groups.map(s=>[...s].slice(0,4).join(' · ')||'No context'),colors}
}
