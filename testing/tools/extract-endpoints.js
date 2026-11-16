// Extracts every NestJS route from server/src/**/*.controller.ts (static analysis, no execution).
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../server/src');
const files=[];(function w(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);fs.statSync(p).isDirectory()?w(p):/\.controller\.ts$/.test(f)&&files.push(p)}})(root);
const out=[];
for(const f of files){
  const src=fs.readFileSync(f,'utf8');const lines=src.split('\n');
  let base='';
  const classGuards=(src.slice(0,src.indexOf('export class')).match(/@(UseGuards|Public|Permissions?|RequirePermission\w*|Roles)\([^)]*\)/g)||[]).join(' ');
  for(let i=0;i<lines.length;i++){
    const cm=lines[i].match(/^\s*@Controller\(\s*(?:'([^']*)'|"([^"]*)")?\s*\)/);if(cm){base=cm[1]??cm[2]??'';continue}
    const m=lines[i].match(/^\s*@(Get|Post|Put|Patch|Delete)\(\s*(?:'([^']*)'|"([^"]*)"|`([^`]*)`)?\s*\)/);
    if(!m)continue;
    // decorators can sit above OR below the route decorator: scan up to the previous blank/brace, down to the handler
    let deco=[];
    for(let j=i-1;j>=0&&j>i-15;j--){const t=lines[j].trim();if(t===''||t==='}'||t.endsWith('}')&&!t.startsWith('@'))break;if(t.startsWith('@'))deco.push(t)}
    let h='';
    for(let j=i+1;j<Math.min(i+30,lines.length);j++){const t=lines[j].trim();if(t.startsWith('@')){deco.push(t);continue}const hm=lines[j].match(/^\s*(?:async\s+)?(\w+)\s*\(/);if(hm){h=hm[1];break}}
    const sub=m[2]??m[3]??m[4]??'';
    out.push({module:path.relative(root,f).split(path.sep)[0],file:path.relative(root,f).split(path.sep).join('/'),method:m[1].toUpperCase(),route:('/api/v1/'+[base,sub].filter(Boolean).join('/')).replace(/\/+/g,'/'),handler:h,auth:[classGuards,...deco.filter(d=>!/^@(Get|Post|Put|Patch|Delete)\(/.test(d))].join(' ').replace(/\s+/g,' ').trim()});
  }
}
fs.writeFileSync(path.join(__dirname,'endpoints.json'),JSON.stringify(out,null,1));
console.log(out.length,'endpoints in',files.length,'controllers');
const by={};out.forEach(e=>by[e.module]=(by[e.module]||0)+1);console.log(by);
