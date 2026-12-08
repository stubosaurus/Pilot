// List MCQ explanations shorter than 20 characters: node tools/short-why.js u5
const fs=require('fs'),vm=require('vm'),c={};c.window=c;vm.createContext(c);
['core',process.argv[2]+'-mcq'].forEach(f=>vm.runInContext(fs.readFileSync(__dirname+'/../js/data/apush/'+f+'.js','utf8'),c));
c.QUESTIONS.filter(x=>x.c==='apush'&&!x.retired).forEach(q=>q.why.forEach(w=>{if(String(w).trim().length<20)console.log(q.id+'\t'+w)}));
