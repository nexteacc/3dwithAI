import {readFileSync,writeFileSync,mkdirSync,copyFileSync,cpSync,accessSync} from 'node:fs'
const projects=JSON.parse(readFileSync('projects.json','utf8'))
const seen=new Set()
function folder(slug){
  if(!/^[a-z0-9][a-z0-9-]*$/.test(slug)||seen.has(slug)) throw Error('Invalid or duplicate path '+slug)
  seen.add(slug)
  const path='site/'+slug
  mkdirSync(path,{recursive:true})
  return path
}
const links=projects.map(({slug,name,aliases=[],dist})=>{
  if(!name||/[<>&"]/.test(name)) throw Error('Invalid project name')
  const dest=folder(slug)
  if(dist){
    accessSync(slug+'/dist/index.html')
    cpSync(slug+'/dist',dest,{recursive:true})
  }else copyFileSync(slug+'/index.html',dest+'/index.html')
  for(const alias of aliases){
    writeFileSync(folder(alias)+'/index.html',`<!doctype html><meta charset="utf-8">
<title>${name}</title><script>location.replace('../${slug}/'+location.search+location.hash)</script>
<a href="../${slug}/">${name}</a>`)
  }
  return '<a href="./'+slug+'/">'+name+' ↗</a>'
})
const first=projects[0]
writeFileSync('site/index.html',readFileSync('home.html','utf8')
  .replace('{{links}}',()=>links.join('\n')).replace('{{slug}}',first.slug).replace('{{name}}',()=>first.name))
writeFileSync('site/.nojekyll','')
