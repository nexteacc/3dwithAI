// A four-glyph signed-distance atlas. One tile is 80 × 112 design units.
// Positive values are inside the contour. Constructed once, independent of DPI.
export function numerals(){
 const w=1280,h=448,c=document.createElement('canvas')
 c.width=w;c.height=h
 const g=c.getContext('2d')
 g.scale(4,4)
 const paths=[
 'M10 41C10 20 22 10 41 10C60 10 70 20 70 35C70 52 56 59 43 69L28 81H55Q62 81 64 73H70L68 101H9V88L36 59C45 49 50 42 50 32C50 23 46 19 39 19C31 19 27 25 27 30C38 36 32 51 21 51Q10 51 10 41Z',
 'M40 9C62 9 72 29 72 56C72 83 62 102 40 102C18 102 8 83 8 56C8 29 18 9 40 9ZM40 19C31 19 29 37 29 56C29 76 31 92 40 92C49 92 51 76 51 56C51 37 49 19 40 19Z',
 'M10 11H71V23C57 46 48 65 48 88C48 97 44 102 36 102C29 102 25 97 25 90C25 72 42 50 56 31H26Q17 31 15 41H8Z',
 'M67 17L64 25C48 18 30 25 28 51C46 36 71 45 71 71C71 90 59 102 40 102C18 102 8 84 8 62C8 27 31 0 67 17ZM40 54C25 54 25 93 40 93C54 93 54 54 40 54Z'
 ]
 for(const path of paths){g.fill(new Path2D(path),'evenodd');g.translate(80,0)}
 // Exact Euclidean distance to antialiased outline samples, in two separable passes.
 const a=g.getImageData(0,0,w,h).data,d=new Float32Array(w*h)
 const f=new Float32Array(w),v=new Int32Array(w),z=new Float64Array(w+1)
 function transform(start,stride,n){
  for(let i=0;i<n;i++)f[i]=d[start+i*stride]
  let k=0;v[0]=0;z[0]=-Infinity;z[1]=Infinity
  for(let q=1;q<n;q++){
   let s
   for(;;){
    const j=v[k];s=(f[q]+q*q-f[j]-j*j)/(2*(q-j))
    if(s>z[k])break
    k--
   }
   k++;v[k]=q;z[k]=s;z[k+1]=Infinity
  }
  k=0
  for(let q=0;q<n;q++){
   while(z[k+1]<q)k++
   d[start+q*stride]=(q-v[k])**2+f[v[k]]
  }
 }
 for(let i=0;i<d.length;i++){
  const j=4*i+3,t=a[j]
  const edge=t>0&&t<255||((t>127)!==(a[j-4]>127))||((t>127)!==(a[j-4*w]>127))
  d[i]=edge?(t/255-.5)**2:1e6
 }
 for(let y=0;y<h;y++)transform(y*w,1,w)
 for(let x=0;x<w;x++)transform(x,w,h)
 for(let i=0;i<d.length;i++)d[i]=Math.sqrt(d[i])*(a[i*4+3]>127?1:-1)
 // Smooth the field before deriving normals to keep reflections continuous.
 const tmp=new Float32Array(d.length)
 for(const step of [1,w]){
  tmp.set(d)
  for(let i=step*3;i<d.length-step*3;i++)tmp[i]=(20*d[i]+15*(d[i-step]+d[i+step])+6*(d[i-2*step]+d[i+2*step])+d[i-3*step]+d[i+3*step])/64
  d.set(tmp)
 }
 const data=new Uint8Array(d.length)
 for(let i=0;i<d.length;i++)data[i]=Math.max(0,Math.min(255,128+Math.round(d[i]*4)))
 return {data,w,h}
}
