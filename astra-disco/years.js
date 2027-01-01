import * as T from 'three'
import {numerals} from './numerals.js'
import metal from './metal.glsl'
import common from './common.glsl'

// Use the same digit atlas and design coordinates on phones and wide screens.
export function addYears(scene, plane, shared){
  const {data,w,h}=numerals()
  const atlas=new T.DataTexture(data,w,h,T.RedFormat)
  atlas.magFilter=atlas.minFilter=T.LinearFilter
  atlas.needsUpdate=true
  const vertexShader=`
    uniform vec2 resolution, center;
    uniform float density;
    out vec2 planeCoord;
    void main(){
      vec2 offset=position.xy*vec2(180.,82.);
      planeCoord=vec2(160.,56.)+offset;
      vec2 clip=(center+offset*density)*2./resolution-1.;
      gl_Position=vec4(clip.x,-clip.y,0.,1.);
    }`
  const rows=[0,-1.39,1.39].map((side,row)=>{
    const uniforms={...shared,glyphs:{value:atlas},row:{value:row},
      center:{value:new T.Vector2()},density:{value:1}}
    const material=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader:common+metal,
      glslVersion:T.GLSL3,transparent:true,depthTest:false,depthWrite:false,side:T.BackSide})
    const mesh=new T.Mesh(plane,material)
    mesh.frustumCulled=false
    mesh.renderOrder=3+row
    scene.add(mesh)
    return (width,height,radius)=>{
      uniforms.center.value.set(width/2+side*radius,row?height*.5+1.69*radius:height*(width >= height * .8 ? .22 : .265))
      uniforms.density.value=row?radius*.00382:Math.min(width/445,height/655)
    }
  })
  return ()=>rows.forEach(resize=>resize(shared.resolution.value.x,shared.resolution.value.y,shared.radius.value))
}
