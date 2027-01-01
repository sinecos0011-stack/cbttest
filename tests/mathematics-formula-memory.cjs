/* Run from repo root: node tests/mathematics-formula-memory.cjs */
process.chdir(require('path').resolve(__dirname,'..'));
const fs=require('fs'), vm=require('vm'), assert=require('assert/strict');
const context=vm.createContext({});
for(const name of ['revision-data','revision-methods','revision-mathematics','math-formula-memory']){
  vm.runInContext(fs.readFileSync(name+'.js','utf8'),context,{filename:name+'.js'});
}
const result=vm.runInContext(`(()=>{
  const totals={chapters:0,families:0,notes:0,formulaLines:0,errors:[]};
  for(const [subject,,chapter,entries] of revisionBook){
    if(subject!=='Mathematics')continue;
    const originals=[...entries,...revisionNotes.filter(r=>r[0]===chapter).map(r=>r.slice(1)),...mathematicsNotes.filter(r=>r[0]===chapter).map(r=>r.slice(1))].map(([label,eq,cue])=>({label,eq,cue}));
    const families=mathematicsFormulaFamilies[chapter];
    if(!families){totals.errors.push(chapter+' has no families');continue;}
    const labels=families.flatMap(f=>f[2]);
    const actual=new Set(originals.map(r=>r.label));
    if(labels.length!==actual.size || new Set(labels).size!==actual.size || labels.some(label=>!actual.has(label))) totals.errors.push(chapter+' coverage mismatch');
    const ordered=organizeMathematicsNotes(chapter,originals);
    if(ordered.length!==originals.length)totals.errors.push(chapter+' lost notes');
    if(ordered.map(r=>r.label).join('|')!==labels.join('|'))totals.errors.push(chapter+' unexpected order');
    for(const row of ordered){
      const source=originals.find(r=>r.label===row.label);
      if(!source || JSON.stringify(source.eq)!==JSON.stringify(row.eq) || source.cue!==row.cue)totals.errors.push(chapter+'/'+row.label+' changed identity, formula or conditions');
      if(!row.memory?.pattern || row.memory.family==='Additional relations')totals.errors.push(chapter+'/'+row.label+' missing memory pattern');
    }
    const future={label:'Future test note',eq:['x=1'],cue:'Future notes must be retained'};
    if(organizeMathematicsNotes(chapter,[...originals,future]).at(-1).label!==future.label)totals.errors.push(chapter+' future note lost');
    totals.chapters++;totals.families+=families.length;totals.notes+=ordered.length;totals.formulaLines+=ordered.reduce((n,r)=>n+r.eq.length,0);
  }
  return totals;
})()`,context);
console.log(JSON.stringify(result,null,2));
assert.equal(result.chapters,27);
assert.equal(result.families,113);
assert.equal(result.notes,744);
assert.equal(result.formulaLines,1266);
assert.equal(result.errors.length,0);
