const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const {EPS,LEVELS,overlap,bounds,valid}=Function(html.slice(html.indexOf('const EPS'),html.indexOf('const cv='))+';return {EPS,LEVELS,overlap,bounds,valid}')();
const assert=require('node:assert/strict');
const p=(x,y,s=2,a=0)=>({x,y,s,a});
let count=0;function test(name,fn){fn();count++;console.log('PASS '+name);}
test('touching edges allowed',()=>assert.equal(overlap(p(1,1),p(3,1)),false));
test('overlapping squares rejected',()=>assert.equal(overlap(p(1,1),p(2,1)),true));
test('separated rotated squares',()=>assert.equal(overlap(p(2,2,2,45),p(7,7,2,30)),false));
test('rotated intersection',()=>assert.equal(overlap(p(2,2,2,45),p(2.5,2,2,15)),true));
test('rotated bounding width',()=>assert.ok(Math.abs(bounds([p(5,5,2,45)]).side-2*Math.SQRT2)<1e-8));
test('out of board rejected',()=>assert.equal(valid([p(.5,.5)]),false));
test('four square compact packing',()=>{let q=[p(1,1),p(3,1),p(1,3),p(3,3)];assert.ok(valid(q));assert.equal(bounds(q).side,4);});
const solutions=[
 [p(1,1),p(3,1),p(1,3),p(3,3)],
 [p(1,1),p(3,1),p(5,1),p(1,3),p(3,3),p(5,3)],
 [p(1.5,1.5,3),p(4,1),p(4,3),p(.5,3.5,1),p(1.5,3.5,1)],
 Array.from({length:9},(_,i)=>p(1+2*(i%3),1+2*Math.floor(i/3))),
 [p(1.5,1.5,3),p(4.5,1.5,3),p(1,4),p(3,4),p(5,4),p(6.5,.5,1),p(6.5,1.5,1)]
];
for(let i=0;i<LEVELS.length;i++)test('level '+(i+1)+' solvable',()=>{assert.deepEqual(solutions[i].map(q=>q.s),LEVELS[i].sizes);assert.ok(valid(solutions[i]));assert.ok(bounds(solutions[i]).side<=LEVELS[i].target+EPS);});
console.log(count+' tests passed');
for(const level of LEVELS)assert.ok(valid(level.tiles));
console.log('All five opening boards valid');
