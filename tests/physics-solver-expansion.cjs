/* Run from repository root: node tests/physics-solver-expansion.cjs */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({});
const run=(src)=>vm.runInContext(src,context);
run(fs.readFileSync('physics-solvers.js','utf8'));
const old=JSON.parse(run('JSON.stringify(physicsSolvers)'));
run(fs.readFileSync('physics-solvers-more.js','utf8'));
const more=JSON.parse(run('JSON.stringify(physicsSolverExpansion)'));
const merged=JSON.parse(run('JSON.stringify(physicsSolvers)'));
assert.equal(Object.keys(more).length,29);
let count=0;const ids=new Set();
const revision=fs.readFileSync('revision.js','utf8');
new vm.Script(revision);
run('const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll(\'"\',"&quot;");');
run(revision.slice(revision.indexOf('  function physicsAtlas'),revision.indexOf('  function organicAtlas')));
for(const [chapter,rows] of Object.entries(more)){
  assert(old[chapter]);assert(rows.length>=10);
  for(const row of rows){
    assert.equal(row.length,5);assert(row.every(v=>typeof v==='string'&&v.trim()));assert(row[1].startsWith('solve_new_'));assert(!ids.has(row[1]));ids.add(row[1]);
    assert(/<(?:path|line|circle|rect|polygon|polyline)\b/.test(row[4]));
    assert(!old[chapter].some(r=>r[1]===row[1]||r[0]===row[0]));
    count++;
  }
  assert.equal(merged[chapter].length,old[chapter].length+rows.length);
  for(const mode of ['Solve by diagram','Reverse Recall']){
    const rendered=run('physicsAtlas('+JSON.stringify(chapter)+',null,'+JSON.stringify(mode)+')');
    for(const row of rows)assert(rendered.includes(row[1]),chapter+' / '+row[1]);
    assert(!rendered.includes('undefined'));
    if(mode==='Solve by diagram')assert.equal((rendered.match(/data-visual=/g)||[]).length,merged[chapter].length);
  }
}
assert(count>=290);
for(const path of ['index.html','sw.js'])assert(fs.readFileSync(path,'utf8').includes('physics-solvers-more.js?v=2921'));
console.log('Checked '+count+' new cards across '+Object.keys(more).length+' chapters; '+Object.values(merged).flat().length+' worked cards total.');
