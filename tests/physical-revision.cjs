process.chdir(require('path').resolve(__dirname,'..'));
const fs=require('fs'),vm=require('vm');const k=vm.createContext({});vm.runInContext(fs.readFileSync('./vendor/katex.min.js','utf8'),k);vm.runInContext(fs.readFileSync('./vendor/mhchem.min.js','utf8'),k);const katex=k.katex;
const c=vm.createContext({});for(const f of ['revision-data','revision-methods','revision-additions','revision-physics','revision-organic','revision-physical'])vm.runInContext(fs.readFileSync(f+'.js','utf8'),c);
const {notes,methods,diagrams,book,prior}=vm.runInContext('({notes:physicalNotes,methods:physicalMethods,diagrams:physicalDiagrams,book:revisionBook,prior:[...revisionNotes,...organicNotes,...revisionMethods.map(x=>[x[0],x[2]]),...revisionAdditions.map(x=>[x[0],x[2]]),...organicMethods.map(x=>[x[0],x[2]])]})',c);
const chapters=new Set(book.map(x=>x[2])), previous=new Set([...book.flatMap(x=>x[3].map(y=>[x[2],y[0]])),...prior].map(x=>x[0]+'/'+x[1]));
let total=0,errors=[],dup=[];
function math(v,l){total++;try{katex.renderToString(v,{throwOnError:true,strict:'ignore',trust:false});}catch(e){errors.push([l,v,e.message]);}}
for(const [chapter,title,eq,cue] of notes){if(!chapters.has(chapter))throw Error(chapter);if(previous.has(chapter+'/'+title))dup.push([chapter,title]);eq.forEach(v=>math(v,title));for(const m of cue.matchAll(/\$([^$]+)\$/g))math(m[1],title);}
for(const [chapter,kind,title,...rest] of methods){if(!chapters.has(chapter))throw Error(chapter);if(previous.has(chapter+'/'+title))dup.push([chapter,title]);for(const str of rest)for(const m of str.matchAll(/\$([^$]+)\$/g))math(m[1],title);}
console.log(JSON.stringify({total,errors,dup,extension:notes.filter(x=>/^Extension/i.test(x[1])).length+methods.filter(x=>/^Extension/i.test(x[2])).length},null,2));if(errors.length||dup.length)process.exitCode=1;
