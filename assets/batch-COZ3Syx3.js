import{a as J,s as X,i as H,p as D,l as E,t as j,u as q,S as Q,N as V,V as i,h as tt,Q as et,E as st,g as nt,v as ot,w as it,x as W,y as at}from"./three-CK51LPUY.js";const rt=(()=>{const t=new j(new Uint8Array([118,172,228,255]),4,1,at);return t.minFilter=V,t.magFilter=V,t.generateMipmaps=!1,t.needsUpdate=!0,t})(),ct={value:0},lt={value:new X},ft={value:new X},ut=`
uniform float nearFade;
uniform vec4 focusA;
uniform vec4 focusB;
varying float vFadeY;
varying float vFadeDepth;
varying float vFadeView;
float bayer2( vec2 a ) {
  a = floor( a );
  return fract( dot( a, vec2( 0.5, a.y * 0.75 ) ) );
}
float focusFade( vec4 f, float depth ) {
  if ( f.z <= 0.0 || depth > f.w - 0.4 ) return 1.0;
  float ring = smoothstep( f.z * 0.55, f.z, length( gl_FragCoord.xy - f.xy ) );
  return max( mix( 0.25, 1.0, ring ), 1.0 - smoothstep( 1.0, 1.4, vFadeY ) );
}
`,ht=`
  #include <project_vertex>
  vec4 fadeWorld = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    fadeWorld = instanceMatrix * fadeWorld;
  #endif
  vFadeY = ( modelMatrix * fadeWorld ).y;
  vec4 fadeOrigin = vec4( 0.0, 0.0, 0.0, 1.0 );
  #ifdef USE_INSTANCING
    fadeOrigin = instanceMatrix * fadeOrigin;
  #endif
  vFadeDepth = -( modelViewMatrix * fadeOrigin ).z;
  vFadeView = -mvPosition.z;`,dt=`
  #include <clipping_planes_fragment>
  if ( nearFade > 0.0 && vFadeY > 0.12 && vFadeDepth < nearFade ) discard;
  float occlusion = min( focusFade( focusA, vFadeView ), focusFade( focusB, vFadeView ) );
  if ( occlusion < 1.0 && bayer2( 0.5 * gl_FragCoord.xy ) * 0.25 + bayer2( gl_FragCoord.xy ) >= occlusion ) discard;`,mt=`
  float rimFacing = 1.0 - saturate( dot( normalize( normal ), normalize( vViewPosition ) ) );
  outgoingLight += mix( diffuseColor.rgb, vec3( 1.0, 0.93, 0.82 ), 0.55 ) * smoothstep( 0.6, 0.9, rimFacing ) * 0.32;
  #include <opaque_fragment>`;function k(t){t.uniforms.nearFade=ct,t.uniforms.focusA=lt,t.uniforms.focusB=ft,t.vertexShader=`varying float vFadeY;
varying float vFadeDepth;
varying float vFadeView;
${t.vertexShader.replace("#include <project_vertex>",ht)}`,t.fragmentShader=`${ut}${t.fragmentShader.replace("#include <clipping_planes_fragment>",dt)}`}function pt(t,e){return t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",mt),e&&k(s)},t.customProgramCacheKey=()=>e?"rim-occlude":"rim",t}function _t(t){return t.onBeforeCompile=k,t.customProgramCacheKey=()=>"occlude",t}const gt=(t={},e=!0)=>pt(new ot({color:16777215,gradientMap:rt,...t}),e),Y=new Map;function G(t){let e=Y.get(t);return e||(e=new E(t),Y.set(t,e)),e}const P=new Map;function Tt(t,e){let s=P.get(e);s||(s=new Map,P.set(e,s));let n=s.get(t);if(!n){const o=new E(t);e<0?o.multiplyScalar(1+e):o.lerp(new E(1,1,1),e),n=`#${o.getHexString()}`,s.set(t,n)}return n}const N=new E(1,1,1),_=new E,$=new WeakMap;function S(t,e){if(e<=0)return;let s=$.get(t);s||(s={start:0,count:0},$.set(t,s)),s.count=e*t.itemSize,t.updateRanges.length=0,t.updateRanges.push(s),t.needsUpdate=!0}class Bt{mesh;n=0;constructor(e,s,n,o=!0){this.mesh=new H(e,s,n),this.mesh.instanceMatrix.setUsage(D),this.mesh.setColorAt(0,N),this.mesh.castShadow=o,this.mesh.frustumCulled=!1,this.mesh.count=0}push(e,s,n=0,o=1){this.n>=this.mesh.instanceMatrix.count||(this.mesh.setMatrixAt(this.n,e),n<=0&&o>=1?this.mesh.setColorAt(this.n,G(s)):(_.copy(G(s)),n>0&&_.lerp(N,n),o<1&&_.multiplyScalar(Math.max(0,o)),this.mesh.setColorAt(this.n,_)),this.n++)}commit(){this.mesh.count=this.n,S(this.mesh.instanceMatrix,this.n),this.mesh.instanceColor&&S(this.mesh.instanceColor,this.n),this.n=0}}function wt(t,e=128){const s=document.createElement("canvas");s.width=s.height=e;const n=s.getContext("2d");n&&t(n,e);const o=new nt(s);return o.colorSpace=Q,o}function vt(t){return wt((e,s)=>{const n=s/2,o=e.createRadialGradient(n,n,0,n,n,n);for(const[u,d]of t)o.addColorStop(u,d);e.fillStyle=o,e.fillRect(0,0,s,s)})}const xt=vt([[0,"rgba(255,255,255,1)"],[.55,"rgba(255,255,255,0.75)"],[1,"rgba(255,255,255,0)"]]),Vt=t=>new J({color:16777215,map:xt,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Rt=1/32,Ft=new i,Mt=new et,Ct=new i,yt=new st;function Ut(t,e,s,n,o,u,d,m=0,F=0,v=0){return t.compose(Ft.set(e,s,n),Mt.setFromEuler(yt.set(F,m,v,"YXZ")),Ct.set(o,u,d))}const Dt={right:0,left:1,top:2,bottom:3,front:4,back:5},w=8,T=[[new i(1,0,0),new i(0,0,-1),new i(0,-1,0)],[new i(-1,0,0),new i(0,0,1),new i(0,-1,0)],[new i(0,1,0),new i(1,0,0),new i(0,0,1)],[new i(0,-1,0),new i(1,0,0),new i(0,0,-1)],[new i(0,0,1),new i(1,0,0),new i(0,-1,0)],[new i(0,0,-1),new i(-1,0,0),new i(0,-1,0)]],At=[2,2,1,0,4,3],B=t=>At[t]??0;function Gt(t){const e=[],s=[],o=.5*(1-1/w),u=new i,d=new i,m=(a,c,r,l,f)=>{const p=u.subVectors(c.p,a.p).cross(d.subVectors(r.p,a.p)).dot(l)>=0?[a,c,r]:[a,r,c];for(const x of p)e.push(x.p.x,x.p.y,x.p.z),s.push(...f(x))},F=a=>[a.u,a.v],v=T.map(([a,c,r],l)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([f=0,h=0])=>({p:a.clone().multiplyScalar(.5).addScaledVector(c,(.5-t)*f).addScaledVector(r,(.5-t)*h),u:(l+.5+f*o)/6,v:.5+h*o,face:l})));if(T.forEach(([a],c)=>{const[r,l,f,h]=v[c]??[];!r||!l||!f||!h||(m(r,l,f,a,F),m(r,f,h,a,F))}),t<=0)return K(e,s);const y=.5-t,I=(a,c,r)=>a.filter(l=>Math.abs(l.p.dot(c)-r)<1e-4);for(let a=0;a<6;a++)for(let c=a+1;c<6;c++){const r=T[a]?.[0],l=T[c]?.[0],f=v[a],h=v[c];if(!r||!l||!f||!h||Math.abs(r.dot(l))>1e-4)continue;const p=new i().crossVectors(r,l),x=I(f,l,y).sort((M,C)=>M.p.dot(p)-C.p.dot(p)),A=I(h,r,y).sort((M,C)=>M.p.dot(p)-C.p.dot(p)),g=B(a)>=B(c)?x:A,b=M=>{const C=g.find(Z=>Math.abs(Z.p.dot(p)-M.p.dot(p))<1e-4)??M;return[C.u,C.v]},[R,z]=x,[O,U]=A;if(!R||!z||!O||!U)continue;const L=r.clone().add(l);m(R,z,U,L,b),m(R,U,O,L,b)}for(const a of[-1,1])for(const c of[-1,1])for(const r of[-1,1]){const l=new i(a,c,r),f=v.flat().filter(g=>Math.abs(g.p.x*a-(Math.abs(g.p.x)>.5-1e-4?.5:y))<1e-4&&Math.abs(g.p.y*c-(Math.abs(g.p.y)>.5-1e-4?.5:y))<1e-4&&Math.abs(g.p.z*r-(Math.abs(g.p.z)>.5-1e-4?.5:y))<1e-4),[h,p,x]=f;if(!h||!p||!x)continue;const A=f.reduce((g,b)=>B(b.face)>B(g.face)?b:g,h);m(h,p,x,l,()=>[A.u,A.v])}return K(e,s)}function K(t,e){const s=new it;return s.setAttribute("position",new W(t,3)),s.setAttribute("uv",new W(e,2)),s.computeVertexNormals(),s}class Nt{constructor(e,s){this.cols=e,this.rows=s,this.width=e*w*6,this.data=new Uint8Array(this.width*s*w*4),this.texture=new j(this.data,this.width,s*w,q),this.texture.colorSpace=Q,this.texture.magFilter=V,this.texture.minFilter=V,this.texture.generateMipmaps=!1,this.grid=new i(e,1/e,1/s)}texture;grid;data;width;next=0;strip=0;add(e){if(this.next>=this.cols*this.rows)throw new Error("pixel atlas full");return this.strip=this.next++,e(this),this.texture.needsUpdate=!0,this.strip}set(e,s,n,[o,u]){if(s<0||n<0||s>=w||n>=w)return;const d=this.strip%this.cols,F=((Math.floor(this.strip/this.cols)*w+n)*this.width+d*w*6+e*w+s)*4,v=Number.parseInt(o.slice(1),16);this.data[F]=v>>16&255,this.data[F+1]=v>>8&255,this.data[F+2]=v&255,this.data[F+3]=u?255:0}fill(e,s=[0,1,2,3,4,5]){for(const n of s)for(let o=0;o<w;o++)for(let u=0;u<w;u++)this.set(n,u,o,e)}draw(e,s,n){s.forEach((o,u)=>{for(let d=0;d<o.length;d++){const m=n[o.charAt(d)];m&&this.set(e,d,u,m)}})}}const bt=`
  #include <uv_vertex>
  vMapUv = ( vec2( mod( aTile.x, atlasGrid.x ), floor( aTile.x / atlasGrid.x ) ) + uv ) * atlasGrid.yz;
  vTileFlash = aTile.y;`,St=`
  #if defined( USE_COLOR )
    diffuseColor.rgb *= mix( vec3( 1.0 ), vColor, sampledDiffuseColor.a );
  #endif
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 1.0 ), vTileFlash );`;function It(t){const e=gt({map:t.texture},!1),s=e.onBeforeCompile;return e.onBeforeCompile=(n,o)=>{s.call(e,n,o),n.uniforms.atlasGrid={value:t.grid},n.vertexShader=`attribute vec2 aTile;
uniform vec3 atlasGrid;
varying float vTileFlash;
${n.vertexShader.replace("#include <uv_vertex>",bt)}`,n.fragmentShader=`varying float vTileFlash;
${n.fragmentShader.replace("#include <color_fragment>",St).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vTileFlash * 0.3;`)}`},e.customProgramCacheKey=()=>"tile",e}class zt{mesh;tiles;n=0;constructor(e,s,n){const o=e.clone();this.tiles=new tt(new Float32Array(n*2),2),this.tiles.setUsage(D),o.setAttribute("aTile",this.tiles),this.mesh=new H(o,s,n),this.mesh.instanceMatrix.setUsage(D),this.mesh.setColorAt(0,N),this.mesh.castShadow=!1,this.mesh.frustumCulled=!1,this.mesh.count=0}push(e,s,n,o=0){this.n>=this.mesh.instanceMatrix.count||(this.mesh.setMatrixAt(this.n,e),this.mesh.setColorAt(this.n,G(s)),this.tiles.setXY(this.n,n,o),this.n++)}commit(){this.mesh.count=this.n,S(this.mesh.instanceMatrix,this.n),this.mesh.instanceColor&&S(this.mesh.instanceColor,this.n),S(this.tiles,this.n),this.n=0}}export{Bt as Batch,Dt as FACE,Nt as PixelAtlas,Rt as S,zt as TileBatch,Gt as bevelBox,Vt as blobMat,xt as blobTexture,G as color,Ut as compose,lt as focusA,ft as focusB,S as markUsed,ct as nearFade,_t as occludeMat,vt as radial,Tt as shade,wt as softTexture,It as tileMat,gt as toonMat};
