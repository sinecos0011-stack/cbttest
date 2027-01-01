/* Run from anywhere: node tests/mathematics-revision.cjs */
process.chdir(require('path').resolve(__dirname,'..'));
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const k=vm.createContext({});
vm.runInContext(fs.readFileSync('./vendor/katex.min.js','utf8'),k);
vm.runInContext(fs.readFileSync('./vendor/mhchem.min.js','utf8'),k);
const c=vm.createContext({});
for(const f of ['revision-data','revision-methods','revision-additions','revision-physics','revision-organic','revision-physical','revision-mathematics','math-visuals'])
  vm.runInContext(fs.readFileSync(f+'.js','utf8'),c);
const {notes,methods,diagrams,book,rebuild,prior}=vm.runInContext('({notes:mathematicsNotes,methods:mathematicsMethods,diagrams:mathematicsDiagrams,book:revisionBook,rebuild:mathematicsRebuild,prior:[...revisionNotes,...revisionMethods.map(x=>[x[0],x[2]]),...revisionAdditions.map(x=>[x[0],x[2]])]})',c);
const chapters=new Set(book.filter(x=>x[0]==='Mathematics').map(x=>x[2]));
const previous=new Set([...book.flatMap(x=>x[3].map(y=>[x[2],y[0]])),...prior].map(x=>x[0]+'/'+x[1]));
const cards=new Set(), noteKeys=new Set(), diagramKeys=new Set();
let total=0,errors=[],dup=[],diagramCount=0;
function math(v,l){total++;try{k.katex.renderToString(v,{throwOnError:true,strict:'ignore',trust:false});}catch(e){errors.push([l,v,e.message]);}}
function inline(v,l){assert.equal((v.match(/\$/g)||[]).length%2,0,'Unmatched dollar in '+l);for(const m of v.matchAll(/\$([^$]+)\$/g))math(m[1],l);}
function unique(ch,title){assert(chapters.has(ch),ch);const id=ch+'/'+title;if(previous.has(id)||cards.has(id))dup.push([ch,title]);cards.add(id);}
for(const [chapter,title,eq,cue] of notes){unique(chapter,title);noteKeys.add(chapter+'/'+title);assert(Array.isArray(eq));assert(cue.trim());eq.forEach(v=>math(v,title));inline(cue,title);}
for(const [chapter,kind,title,...rest] of methods){unique(chapter,title);assert(['Method','Exception'].includes(kind));assert(rest.slice(0,4).every(x=>x.trim()));rest.forEach(v=>inline(v,title));}
for(const [chapter,arr] of Object.entries(diagrams)){assert(chapters.has(chapter));for(const [title,name,id,cue,question,svg] of arr){
  assert(noteKeys.has(chapter+'/'+title),'Unlinked diagram '+id);assert(!diagramKeys.has(id));diagramKeys.add(id);diagramCount++;
  assert(name.trim() && cue.trim() && question.trim() && svg.trim());assert(!/<(?:script|foreignObject|image|use)\b|\bon\w+\s*=/i.test(svg),id);
}}
for(const chapter of chapters){assert(notes.some(n=>n[0]===chapter));assert(methods.some(m=>m[0]===chapter&&m[1]==='Method'));assert(methods.some(m=>m[0]===chapter&&m[1]==='Exception'));assert(diagrams[chapter]?.length);assert(rebuild[chapter]?.trim());}
const result={chapters:chapters.size,notes:notes.length,formulaLines:notes.reduce((a,n)=>a+n[2].length,0),methods:methods.filter(m=>m[1]==='Method').length,exceptions:methods.filter(m=>m[1]==='Exception').length,diagrams:diagramCount,mathExpressions:total,errors,dup,extensions:notes.filter(x=>/^Extension/i.test(x[1])).length+methods.filter(x=>/^Extension/i.test(x[2])).length};
console.log(JSON.stringify(result,null,2));assert(!errors.length&&!dup.length);
