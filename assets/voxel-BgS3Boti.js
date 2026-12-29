import{color as d,markUsed as g,toonMat as T}from"./batch-COZ3Syx3.js";import{B as z,h as N,p as u,i as U,l as M,g as A,S as H,N as V}from"./three-CK51LPUY.js";const r={plain:0,brick:1,planks:2,window:3,metal:4,burnt:5,leaves:6,hazard:7,cloth:8,stone:9,shingles:10,vent:11,tread:12,crate:13,concrete:14,screen:15},i=4,l=16,I=8,B=(a,o)=>(t,e)=>{for(let s=0;s<l;s++)for(let n=0;n<l;n++)t(n,s,a+Math.floor(e()*3)*((o-a)/2))},k={[r.plain]:B(236,255),[r.brick]:(a,o)=>{for(let t=0;t<l;t++)for(let e=0;e<l;e++){const s=Math.floor(t/4),n=t%4===3||(e+s%2*4)%8===7;a(e,t,n?168:222+Math.floor(o()*3)*14)}},[r.planks]:(a,o)=>{for(let t=0;t<l;t++){const e=215+Math.floor(t/4)*37%3*16;for(let s=0;s<l;s++){const n=t%4===3,c=t%4===1&&(s===1||s===14),x=o()<.08?-18:0;a(s,t,n?150:c?120:e+x)}}},[r.window]:a=>{for(let o=0;o<l;o++)for(let t=0;t<l;t++){const e=t<2||t>13||o<2||o>13||t===7||t===8||o===7||o===8,s=!e&&(t-o===3||t-o===4)&&t<7;a(t,o,e?240:s?210:92)}},[r.metal]:(a,o)=>{for(let t=0;t<l;t++)for(let e=0;e<l;e++)a(e,t,t===15||e===15?170:(e===2||e===12)&&(t===2||t===12)?255:t===0||e===0?250:222+Math.floor(o()*2)*10)},[r.burnt]:(a,o)=>{for(let t=0;t<l;t++)for(let e=0;e<l;e++){const s=Math.sin(e*1.7+t*.6)+Math.cos(t*1.3-e*.4)+o()*1.2;a(e,t,s>1.5?125:s>.5?175:220)}},[r.leaves]:(a,o)=>{for(let t=0;t<l;t++)for(let e=0;e<l;e++){const s=o();a(e,t,s<.18?165:s<.32?255:215)}},[r.hazard]:a=>{for(let o=0;o<l;o++)for(let t=0;t<l;t++)a(t,o,(t+o)%8<4?255:52)},[r.cloth]:(a,o)=>{for(let t=0;t<l;t++)for(let e=0;e<l;e++){const s=(e+t)%2===0?235:215;a(e,t,(t===0||t===15?175:0)||s-(o()<.06?30:0))}},[r.stone]:(a,o)=>{for(let t=0;t<l;t++)for(let e=0;e<l;e++){const s=e===5&&t<9||t===9&&e>3||e===11&&t>9;a(e,t,s?150:205+Math.floor(o()*3)*18)}},[r.shingles]:a=>{for(let o=0;o<l;o++)for(let t=0;t<l;t++){const e=Math.floor(o/4),s=o%4===3||o%4===2&&(t+e*2)%4===0;a(t,o,s?160:e%2?215:240)}},[r.vent]:a=>{for(let o=0;o<l;o++)for(let t=0;t<l;t++)a(t,o,o%4<2?95:225)},[r.tread]:a=>{for(let o=0;o<l;o++)for(let t=0;t<l;t++)a(t,o,(o+Math.abs(t-7.5)*.7)%5<2?150:225)},[r.crate]:(a,o)=>{for(let t=0;t<l;t++)for(let e=0;e<l;e++){const s=e<2||e>13||t<2||t>13,n=Math.abs(e-t)<1.5||Math.abs(e+t-15)<1.5;a(e,t,s?168:n?190:232+Math.floor(o()*2)*12)}},[r.concrete]:(a,o)=>{for(let t=0;t<l;t++)for(let e=0;e<l;e++){const s=o();a(e,t,s<.08?170:s<.2?200:s>.9?250:228)}},[r.screen]:(a,o)=>{for(let t=0;t<l;t++)for(let e=0;e<l;e++){const s=e<1||e>14||t<1||t>14,n=t%3===1&&e>2&&e<3+t*7%11;a(e,t,s?70:n?255:130+(o()<.1?30:0))}}},X=(()=>{const a=document.createElement("canvas");a.width=a.height=i*l;const o=a.getContext("2d");let t=17;const e=()=>(t=t*16807%2147483647,t/2147483647);if(o){const n=i*l,c=o.createImageData(n,n),x=c.data;for(const h of Object.values(r)){const C=h%i*l,b=Math.floor(h/i)*l;k[h]((S,w,E)=>{const m=C+Math.floor(S),y=b+Math.floor(w);if(m<0||y<0||m>=n||y>=n)return;const P=Math.max(0,Math.min(255,Math.round(E))),v=(y*n+m)*4;x[v]=x[v+1]=x[v+2]=P,x[v+3]=255},e)}o.putImageData(c,0,0)}const s=new A(a);return s.colorSpace=H,s.magFilter=V,s.minFilter=V,s.generateMipmaps=!1,s.flipY=!1,s})(),_=`#include <begin_vertex>
  #ifdef USE_INSTANCING
    vec3 voxScale = vec3( length( instanceMatrix[ 0 ].xyz ), length( instanceMatrix[ 1 ].xyz ), length( instanceMatrix[ 2 ].xyz ) );
  #else
    vec3 voxScale = vec3( 1.0 );
  #endif
  vVoxHalf = abs( position ) * voxScale;
  vVoxP = position * voxScale;
  vVoxN = abs( normal );
  vVoxCell = aCell;`,F=`
  vec2 voxUv;
  vec2 voxEdge;
  if ( vVoxN.x > 0.5 ) {
    voxUv = vVoxP.zy + vVoxHalf.zy;
    voxEdge = vVoxHalf.zy - abs( vVoxP.zy );
  } else if ( vVoxN.y > 0.5 ) {
    voxUv = vVoxP.xz + vVoxHalf.xz;
    voxEdge = vVoxHalf.xz - abs( vVoxP.xz );
  } else {
    voxUv = vVoxP.xy + vVoxHalf.xy;
    voxEdge = vVoxHalf.xy - abs( vVoxP.xy );
  }
  vec2 voxTile = fract( voxUv * ${(I/l).toFixed(4)} );
  voxTile.y = 1.0 - voxTile.y;
  vec2 voxCellXY = vec2( mod( vVoxCell, ${i}.0 ), floor( vVoxCell / ${i}.0 ) );
  vec4 voxTex = texture2D( map, ( voxCellXY + clamp( voxTile, 0.001, 0.999 ) ) * ${(1/i).toFixed(4)} );
  float voxBevel = 1.0 - step( 0.055, min( voxEdge.x, voxEdge.y ) );
  diffuseColor.rgb *= voxTex.rgb * ( 1.0 + voxBevel * 0.28 );`;function R(a={},o=!0){const t=T({...a,map:X},o),e=t.onBeforeCompile.bind(t),s=t.customProgramCacheKey.bind(t);return t.onBeforeCompile=(n,c)=>{e(n,c),n.vertexShader=`attribute float aCell;
varying vec3 vVoxP;
varying vec3 vVoxHalf;
varying vec3 vVoxN;
varying float vVoxCell;
${n.vertexShader.replace("#include <begin_vertex>",_)}`,n.fragmentShader=`varying vec3 vVoxP;
varying vec3 vVoxHalf;
varying vec3 vVoxN;
varying float vVoxCell;
${n.fragmentShader.replace("#include <map_fragment>",F)}`},t.customProgramCacheKey=()=>`${s()}-vox`,t}const p=new M(1,1,1),f=new M;class G{mesh;cells;n=0;constructor(o,t,e=!0,s=1){const n=new z(s,s,s);this.cells=new N(new Float32Array(t),1),this.cells.setUsage(u),n.setAttribute("aCell",this.cells),this.mesh=new U(n,o,t),this.mesh.instanceMatrix.setUsage(u),this.mesh.setColorAt(0,p),this.mesh.castShadow=e,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0}push(o,t,e=r.plain,s=0,n=1){this.n>=this.cells.count||(this.mesh.setMatrixAt(this.n,o),s<=0&&n>=1?this.mesh.setColorAt(this.n,d(t)):(f.copy(d(t)),s>0&&f.lerp(p,s),n<1&&f.multiplyScalar(Math.max(0,n)),this.mesh.setColorAt(this.n,f)),this.cells.setX(this.n,e),this.n++)}commit(){this.mesh.count=this.n,g(this.mesh.instanceMatrix,this.n),this.mesh.instanceColor&&g(this.mesh.instanceColor,this.n),g(this.cells,this.n),this.n=0}}export{r as CELL,G as VoxelBatch,R as voxelMat};
