const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const {keyOf,joined}=Function(html.slice(html.indexOf('function keyOf'),html.indexOf('let found,'))+';return {keyOf,joined}')()
assert(!joined([[0,0],[1,1],[2,1],[2,2]]))
assert.equal(keyOf([[0,0],[1,0],[2,0],[3,0]]),keyOf([[2,1],[2,2],[2,3],[2,4]]))
assert.notEqual(keyOf([[0,0],[0,1],[0,2],[1,2]]),keyOf([[1,0],[1,1],[1,2],[0,2]]))
for(let n of [4,5]){
 const keys=new Set()
 let count=0
 function visit(start,cells){
  if(cells.length===n){
   if(joined(cells)){keys.add(keyOf(cells));count++}
   return
  }
  for(let i=start;i<25;i++)visit(i+1,cells.concat([[i%5,Math.floor(i/5)]]))
 }
 visit(0,[])
 assert.equal(keys.size,n===4?7:18)
 console.log('PASS',n,'tiles',count,'connected placements',keys.size,'unique shapes')
}
