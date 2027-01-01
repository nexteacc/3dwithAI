import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
const projects=JSON.parse(readFileSync('projects.json','utf8'))
const seen=new Set()
const links=projects.map(({slug,name})=>{
  if(!/^[a-z0-9][a-z0-9-]*$/.test(slug)||seen.has(slug)||!name||/[<>&"]/.test(name)) throw Error('Invalid project '+slug)
  seen.add(slug)
  mkdirSync('site/'+slug,{recursive:true})
  copyFileSync(slug+'/index.html','site/'+slug+'/index.html')
  return '<a href="./'+slug+'/">'+name+' ↗</a>'
})
const first=projects[0]
writeFileSync('site/index.html',readFileSync('home.html','utf8')
  .replace('{{links}}',()=>links.join('\n')).replace('{{slug}}',first.slug).replace('{{name}}',()=>first.name))
writeFileSync('site/.nojekyll','')
