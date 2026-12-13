const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict')
const files=['catalog','roles','index-data','research','workflows']
const {r,a,v,m,f,questions,exercises,idx,b,projects}=vm.runInNewContext(files.map(n=>fs.readFileSync(path.join(__dirname,'..',n+'.js'),'utf8')).join('\n')+';({r:roles,a:abilityAtoms,v:companyValues,m:motherClasses,f:familyNames,questions:criteria,exercises:paths,idx:occupationIndex,b:benches,projects:relatedRepos})')
assert.deepEqual([r.length,new Set(r.map(x=>x.title)).size,a.length,v.length,m.length,f.length-1,questions.length,exercises.length,idx.length,b.length,projects.length],[132,132,16,14,10,35,9,6,1016,20,20])
const refs=new Set(idx.map(x=>x[0]))
assert.equal(refs.size,1016)
assert.equal(idx.filter(x=>x[2].length).length,910)
for(const [code,,marks] of idx)assert.ok(!marks.length||marks.length===10&&marks.every(([id,x])=>id>=0&&id<10&&x>=1&&x<=5),code)
for(const x of r)assert.ok(x.title&&x.task&&x.proof&&x.outcome&&f[x.family]&&x.family>0&&m[x.major]&&refs.has(x.ref)&&x.atoms.every(i=>a[i-1])&&x.values.every(i=>v[i-1]),x.title)
for(const [, , , , title] of exercises)assert.ok(r.some(x=>x.title===title),title)
for(let i=0;i<b.length;i++){const x=b[i];assert.ok(x.total===x.score.reduce((a,b)=>a+b)&&(!i||x.total<=b[i-1].total)&&x.source.includes(x.commit)&&x.other.includes(x.commit),x.title)}
console.log('通过。132 个中文案例，1,016 条英文索引，20 个职业参考项目，20 个工作台。')
