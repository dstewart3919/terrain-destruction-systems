// All GLSL. COMMON is shared by everything that is lit, so ground, rocks, grass and dust agree on sun, sky, haze and shadow.
export const COMMON = /* glsl */`
#define N 513
#define CELL .3125
#define HALF 80.
precision highp sampler2DShadow; precision highp sampler2DArray;
uniform highp sampler2DArray tH; uniform highp sampler2D tMH; uniform sampler2DArray tA,tB,tC; uniform sampler2D tMA,tMB,tMC,tW,tIx; uniform vec2 uFar; uniform sampler2D tM; uniform highp sampler2DShadow tSh; uniform sampler2D tPl; uniform mat4 uShM; uniform vec4 uShI; // texel world size, -, plume on, sky open
uniform vec2 uOrg; uniform vec3 uSun, uSunC, uZen, uHor, uGnd, uCam; uniform float uFog, uTime, uWet, uCut; uniform vec4 uWave[4]; uniform vec4 uL[3]; uniform vec3 uLc[3];
// two maps of the ground: the middle one (2.5 m, whole land) and fine blocks (31 cm) lying on it. gw says how much of the fine one counts.
float gw(vec2 p){ float w=textureLod(tW,((p+1680.)/20.+.5)/169.,0.).r*(1.-smoothstep(uFar.x,uFar.y,distance(p,uCam.xz))); return w>.996?1.:w; }
vec3 bAt(vec2 p){ ivec2 b=clamp(ivec2(floor((p+1680.)/160.)),ivec2(0),ivec2(20)); return vec3((p+1680.-vec2(b)*160.)/CELL,floor(texelFetch(tIx,b,0).r*255.+.5)); }
float hAt(vec2 p){ p=clamp(p,-1680.,1680.); float w=gw(p),h=0.; if(w<1.){ vec2 g=min((p+1680.)/2.5,vec2(1343.999)); ivec2 i=ivec2(g); vec2 f=g-vec2(i); h=mix(mix(texelFetch(tMH,i,0).r,texelFetch(tMH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(tMH,i+ivec2(0,1),0).r,texelFetch(tMH,i+ivec2(1,1),0).r,f.x),f.y); }
  if(w>0.){ vec3 q=bAt(p); vec2 g=min(q.xy,vec2(511.999)); ivec2 i=ivec2(g); int l=int(q.z); vec2 f=g-vec2(i); h=mix(h,mix(mix(texelFetch(tH,ivec3(i,l),0).r,texelFetch(tH,ivec3(i+ivec2(1,0),l),0).r,f.x),mix(texelFetch(tH,ivec3(i+ivec2(0,1),l),0).r,texelFetch(tH,ivec3(i+ivec2(1,1),l),0).r,f.x),f.y),w); } return h; }
vec4 mixAt(sampler2DArray T,sampler2D M,vec2 p,float w){ vec4 r=vec4(0.); if(w<1.) r=textureLod(M,((p+1680.)/2.5+.5)/1345.,0.); if(w>0.){ vec3 q=bAt(p); r=mix(r,textureLod(T,vec3((q.xy+.5)/513.,q.z),0.),w); } return r; }
// one corner of a square piece: a place on the land; with distance every other corner slides onto its neighbour, until the next larger square takes over
uniform vec4 uEye; vec2 spot(vec2 g,vec3 n){ vec2 p=n.xy+g*n.z; float d=length(vec3(p.x-uEye.x,uEye.y,p.y-uEye.z)),k=clamp((d/(n.z*3.2*uEye.w)-.86)/.12,0.,1.); return clamp(p-fract(g*.5)*2.*n.z*k,-1680.,1680.); }
// ground waves rolling out from blasts and quakes: x,z,age,height
float wave(vec2 p){ float s=0.; for(int i=0;i<4;i++){ vec4 w=uWave[i]; if(w.w==0.)continue; float d=distance(p,w.xy),a=w.z*27.-d; if(a>0.&&a<26.) s+=w.w*sin(a*.8)*exp(-a*.17)*smoothstep(0.,1.6,a)/(1.+d*.05); } return s; }
`;
// lighting, for fragment shaders only
const LIT = /* glsl */`
vec2 farLight(vec3 p){ vec2 u=(p.xz+1600.)/3210.+.0016; return u.x<0.||u.y<0.||u.x>1.||u.y>1.?vec2(1.):texture(tM,u).rg; }
float shadow(vec3 p,vec3 n){ float far=farLight(p).r; if(far<.01) return 0.; float r=uShI.x; vec4 q=uShM*vec4(p+n*r*2.2,1.); vec3 c=q.xyz*.5+.5; float rim=max(abs(q.x),abs(q.y)); if(rim>.98||c.z>1.) return far; float s=0.; float a=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))*6.283; vec2 d=vec2(cos(a),sin(a))*uShI.y*1.7; s+=texture(tSh,vec3(c.xy+d,c.z)); s+=texture(tSh,vec3(c.xy-d,c.z)); s+=texture(tSh,vec3(c.xy+vec2(-d.y,d.x)*.6,c.z)); s+=texture(tSh,vec3(c.xy+vec2(d.y,-d.x)*.6,c.z)); return mix(s*.25,1.,smoothstep(.84,.98,rim))*far; }
float plume(vec3 p){ vec4 q=uShM*vec4(p,1.); vec2 c=q.xy*.5+.5; if(uShI.z<.5||c.x<0.||c.x>1.||c.y<0.||c.y>1.) return 1.; return 1.-.85*texture(tPl,c).r; }
vec3 skyAmb(vec3 n){ float u=n.y*.5+.5; return mix(uGnd*(uSunC*max(uSun.y,0.)*.32+uHor*.5),mix(uHor,uZen,.45)*.95,smoothstep(0.,1.,u)); }
vec3 blastLight(vec3 p,vec3 n){ vec3 s=vec3(0.); for(int i=0;i<3;i++){ if(uL[i].w<=0.)continue; vec3 d=uL[i].xyz-p; float r2=dot(d,d); s+=uLc[i]*(max(dot(n,d)*inversesqrt(r2),0.)*.8+.2)/(1.+r2/(uL[i].w*uL[i].w)); } return s; }
vec3 haze(vec3 c,vec3 p){ vec3 v=p-uCam; float d=length(v); float f=1.-exp(-d*uFog*exp(-max(p.y,0.)*.0028)); float g=pow(max(dot(v/d,uSun),0.),6.); if(!(c.x+c.y+c.z<400.)) c=vec3(.2); return mix(max(c,vec3(0.)),uHor*(.92+.0*g)+uSunC*.09*g,f); }
`;
// ground layers, blended by their own height so stones poke through soil
export const LAYERS = /* glsl */`
uniform sampler2DArray tLA, tLN; uniform vec4 uLay[9]; uniform vec4 uRel[3]; uniform vec3 uStrata; uniform float uGrassy, uBands, uSnow; uniform float uPom;
vec3 gBW, gPx, gPy, gP; vec3 gAlb, gNrm; float gW, gRgh; vec4 gMix; float gM, gFar;
// the same tile never repeats side by side: the texture is shifted from patch to patch, and patches melt into each other
void top(float L,float k,out vec3 a,out vec3 t){ vec2 u=gP.xz*k, x=gPx.xz*k, y=gPy.xz*k; if(gMix.z<.97){ vec3 q=vec3(u+fract(sin(gMix.x*vec2(12.99,78.23))*43.7),L); a=textureGrad(tLA,q,x,y).rgb; t=textureGrad(tLN,q,x,y).xyz; } else { a=vec3(0.); t=vec3(0.); }
  if(gMix.z>.03){ vec3 q=vec3(u+fract(sin(gMix.y*vec2(12.99,78.23))*43.7),L); a=mix(a,textureGrad(tLA,q,x,y).rgb,gMix.z); t=mix(t,textureGrad(tLN,q,x,y).xyz,gMix.z); } }
void lay1(int s,float w,float z,float part){
  float L=float(s), k=uLay[s].x*z; vec3 a=vec3(0.),nm=vec3(0.); float hh=0.;
  if(gBW.y>.08){ vec3 c,t; top(L,k,c,t); a+=gBW.y*c; hh+=gBW.y*t.z; nm.xz+=gBW.y*(t.xy*2.-1.); }
  if(gBW.x>.08){ vec2 q=vec2(k,-k); a+=gBW.x*textureGrad(tLA,vec3(gP.zy*q,L),gPx.zy*q,gPy.zy*q).rgb; vec3 t=textureGrad(tLN,vec3(gP.zy*q,L),gPx.zy*q,gPy.zy*q).xyz; hh+=gBW.x*t.z; nm.zy+=gBW.x*(t.xy*2.-1.)*vec2(1.,-1.); }
  if(gBW.z>.08){ vec2 q=vec2(k,-k); a+=gBW.z*textureGrad(tLA,vec3(gP.xy*q,L),gPx.xy*q,gPy.xy*q).rgb; vec3 t=textureGrad(tLN,vec3(gP.xy*q,L),gPx.xy*q,gPy.xy*q).xyz; hh+=gBW.z*t.z; nm.xy+=gBW.z*(t.xy*2.-1.)*vec2(1.,-1.); }
  float ww=(w*w*(.08+hh*hh*1.6)+w*.02)*part; gAlb+=a*uLay[s].yzw*ww; gNrm+=nm*ww; gW+=ww; gRgh+=(s==4?.72:s==3||s==6?.8:.95)*ww;
}
void lay(int s,float w){ if(w<.035) return; if(s!=4&&s!=3){ lay1(s,w,1.,1.); return; } bool nr=gFar<1.; float t=nr?gFar:gFar-1.; if(t<.97) lay1(s,w,nr?1.:.36,1.-t); if(t>.03) lay1(s,w,nr?.36:.13,t); }
float rel(int s){ return s<4?uRel[0][s]:s<8?uRel[1][s-4]:uRel[2].x; }
// d depth below the old surface, l cover of loose dirt, k what it is made of, g cover (turf or snow), b burnt, sp scree / dry / stream bed
void ground(vec3 p,vec3 n,float d,float l,float k,float g,float b,vec4 sp){
  gP=p; gPx=dFdx(p); gPy=dFdy(p); vec3 w=abs(n); w=w*w; w*=w; gBW=w/(w.x+w.y+w.z); gAlb=gNrm=vec3(0.); gW=gRgh=0.;
  float m=texture(tLN,vec3(p.xz*.019,0.)).a-.5, m2=texture(tLN,vec3(p.xz*.0053+.3,0.)).a-.5, m3=texture(tLN,vec3(p.xz*.13+p.y*vec2(.07,.11),0.)).a-.5; gM=m3;
  float pt=(texture(tLN,vec3(p.xz*.041+.7,0.)).a)*7.; gMix=vec4(floor(pt),floor(pt)+1.,smoothstep(.30,.70,fract(pt)+m3*.25),0.);
  float rk0=smoothstep(.40,.56,sp.w+((texture(tLN,vec3(p.xz*.31+p.y*.13,0.)).a-.5)*.45+m3*.55)*min(1.,sp.w*3.)); d=max(0.,d+(m*.9+m3*.8)*min(d,1.)); float lo=smoothstep(.10,.42,l+m3*.25);
  float s0=1.-smoothstep(.02,.16,d), s1=1.-smoothstep(uStrata.x*.8,uStrata.x*1.25,d), s2=1.-smoothstep(uStrata.y*.88,uStrata.y*1.12,d), s3=1.-smoothstep(uStrata.z*.9,uStrata.z*1.1,d), so=1.-lo;
  float gr=uGrassy>.5?smoothstep(.25,.6,g+m3*.7):1., wt=s0*so; float wS=smoothstep(.30,.62,sp.x+m3*.55), wB=(1.-wS)*smoothstep(.28,.72,sp.z+m3*.5), wA=(1.-wS)*(1.-wB)*smoothstep(.12,.88,sp.y+m3*.55+m*.25), w0=1.-wS-wB-wA; float bare=max(gr,max(wS,wB)); wt*=bare;
  float cd=distance(p,uCam); gFar=smoothstep(65.,130.,cd+m3*40.)+smoothstep(260.,420.,cd+m3*70.);
  float r=smoothstep(.35,.85,k+m*.5); float W[9]; W[0]=wt*w0; W[1]=(s1-s0*bare)*so; W[2]=(s2-s1)*so; W[3]=(s3-s2)*so+lo*r; W[4]=(1.-s3)*so; W[5]=lo*(1.-r); W[6]=wt*wS; W[7]=wt*wA; W[8]=wt*wB; rk0*=so; for(int i=0;i<9;i++) if(i!=5&&i!=3) W[i]*=1.-rk0; W[3]=mix(W[3],lo*r,rk0); W[4]+=rk0; // natural rock replaces every layer, unless loose dirt lies on it
  // close up, stones and cracks get real depth: the eye ray is followed down into the relief
  if(uPom>.5&&cd<26.&&gBW.y>.5){ int im=0; float bw=0.; for(int i=0;i<9;i++) if(W[i]>bw){ bw=W[i]; im=i; } float dp=rel(im)*(1.-smoothstep(12.,26.,cd))*smoothstep(.5,.8,gBW.y); if(dp>.004){ vec3 V=normalize(uCam-p); float vn=max(dot(V,n),.22); vec2 st=-V.xz/vn*dp/uPom; float kk=uLay[im].x, h=1., t=0.; vec2 of=fract(sin((gMix.z<.5?gMix.x:gMix.y)*vec2(12.99,78.23))*43.7), q=p.xz; float ph=1.,pt2=1.; for(float i=0.;i<uPom;i++){ t=textureGrad(tLN,vec3(q*kk+of,float(im)),gPx.xz*kk,gPy.xz*kk).z; if(t>=h) break; ph=h; pt2=t; h-=1./uPom; q+=st; } float a1=t-h,a0=ph-pt2; q-=st*clamp(a1/max(a1+a0,.001),0.,1.); gP.xz=q; } }
  lay(0,W[0]); lay(1,W[1]); lay(2,W[2]); lay(3,W[3]); lay(4,W[4]); lay(5,W[5]); lay(6,W[6]); lay(7,W[7]); lay(8,W[8]); gP=p;
  gAlb/=gW; gNrm/=gW; gRgh/=gW;
  { vec2 q=p.xz*.071+vec2(.37,.11); float dl=texture(tLA,vec3(q,0.)).g, bl=texture(tLA,vec3(q,0.),6.).g, dl2=texture(tLN,vec3(p.xz*.045+p.y*.03,3.)).z, fd=smoothstep(12.,60.,cd), md=clamp(dl/max(bl,.02),.45,1.7); gAlb*=mix(1.,mix(.72+.56*dl2,md,W[0]),.25+.45*fd); }
  gAlb*=1.+m*.36+m2*.42; gAlb*=mix(vec3(1.),mix(vec3(1.14,1.0,.86),vec3(.84,.96,.93),smoothstep(-.22,.22,m2+m*.5)),(W[0]+W[7])*uGrassy*step(-900.,uSnow));
  // rock beds: thin dark and light seams everywhere, wide coloured bands where the ground has them
  float ry=p.y+m*2.2+m3*.5, rk=max(rk0,(1.-s2)*so)*(1.-n.y*.6); float bed=.5+.5*sin(ry*3.1)*sin((p.y*.37+m2*3.)*3.1); gAlb*=mix(1.,.76+.42*bed,rk);
  if(uBands>0.){ float q=(p.y+m*1.6)*.42; float f=fract(q),i=floor(q); float h1=fract(sin(i*12.9898)*43758.5),h2=fract(sin((i+1.)*12.9898)*43758.5); float t=mix(h1,h2,smoothstep(.72,1.,f)); vec3 c=t<.33?mix(vec3(1.35,.85,.72),vec3(.72,.62,.62),t*3.):t<.66?mix(vec3(.72,.62,.62),vec3(1.14,1.24,1.30),t*3.-1.):mix(vec3(1.14,1.24,1.30),vec3(1.2,1.0,.82),t*3.-2.); gAlb*=mix(vec3(1.),c,max(rk,(1.-s1)*so*(1.-n.y)*1.2)*uBands*.75); }
  if(uSnow<9000.&&uSnow>-900.){ float sn=smoothstep(0.,55.,p.y-uSnow+m2*150.+m*60.)*smoothstep(.42,.72,n.y+m3*.25); gAlb=mix(gAlb,vec3(.66,.71,.78),sn); }
  gAlb=mix(gAlb,gAlb*vec3(.17,.155,.15)+.006,b*(.78+.4*m3)); gAlb*=1.-.42*uWet; gRgh=mix(gRgh,.32,uWet*.8);
}
vec3 lit(vec3 p,vec3 gn,vec3 n,float ao,float sh){
  vec3 V=normalize(uCam-p), H=normalize(V+uSun); float nl=max(dot(n,uSun),0.), nh=max(dot(n,H),0.), a=gRgh*gRgh, q=nh*nh*(a*a-1.)+1., sp=a*a/(q*q)*.25/max(.1,mix(max(dot(n,V),.05),1.,a*.5)); float fr=.035+.6*pow(1.-max(dot(V,H),0.),5.);
  vec3 dir=uSunC*nl*sh*(gAlb+vec3(sp*fr*.32)); vec3 am=skyAmb(n)*uShI.w; float bounce=max(0.,.45-.5*n.y)*max(uSun.y,0.); am+=uSunC*gAlb*bounce*.16;
  vec3 c=dir+am*gAlb*ao*ao*mix(vec3(1.),gAlb*1.6+.3,.35)+am*fr*(1.-gRgh)*.8*ao+blastLight(p,n)*gAlb; return c.x+c.y+c.z<200.?max(c,vec3(0.)):vec3(.2);
}
`;
export const terrainV = COMMON + /* glsl */`attribute vec3 aN; varying vec3 vP; void main(){ vec2 g=spot(position.xy,aN); vec3 p=vec3(g.x,hAt(g)+wave(g),g.y); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const terrainF = COMMON + LIT + LAYERS + /* glsl */`
varying vec3 vP;
uniform vec4 uBrush; uniform vec4 uHot[3]; uniform vec3 uFuse;
void main(){
  if(vP.z>uCut) discard;
  float w=gw(vP.xz); vec4 A=mixAt(tA,tMA,vP.xz,w),B=mixAt(tB,tMB,vP.xz,w),C=mixAt(tC,tMC,vP.xz,w); vec2 q=A.xy*255./127.-1.00394; vec3 gn=normalize(vec3(q.x,sqrt(max(.02,1.-dot(q,q))),q.y)); float ao=A.z*1.104*mix(1.,farLight(vP).g,.5);
  float d=B.x*B.x*16., l=B.y*B.y*1.2, sl2=1.-gn.y; d+=1.5*smoothstep(.34,.62,sl2)*(1.-smoothstep(.02,.1,l)); float g=B.w*(1.-smoothstep(.30,.48,sl2));
  ground(vP,gn,d,l,A.w,g,B.z,C);
  float far=1.-smoothstep(60.,400.,distance(vP,uCam))*.55; vec3 n=normalize(gn+gNrm*1.25*far); float sh=shadow(vP,gn)*plume(vP)*smoothstep(-.05,.12,dot(gn,uSun));
  vec3 c=lit(vP,gn,n,ao,sh);
  for(int i=0;i<3;i++){ vec4 h=uHot[i]; if(h.w<=0.)continue; float r=distance(vP.xz,h.xy)/h.z; if(r<1.2){ float t=h.w*(1.-smoothstep(.1,1.2,r))*(.35+1.5*(1.-gAlb.g*3.)*(texture(tLN,vec3(vP.xz*.17,2.)).z)); c+=vec3(3.2,.75,.12)*max(0.,t-.25)*1.6; } }
  if(uBrush.w>0.){ float r=distance(vP.xz,uBrush.xy),w=fwidth(r)*1.3+.03; float ring=1.-smoothstep(w,w*2.,abs(r-uBrush.z)); float dash=step(.32,fract(atan(vP.z-uBrush.y,vP.x-uBrush.x)*5.093+uTime*.25)); float dot_=1.-smoothstep(w,w*2.2,r-.05); c=mix(c,vec3(1.35,.12,.62)*(.6+.4*uSunC),clamp(ring*dash+dot_,0.,1.)*uBrush.w); }
  gl_FragColor=vec4(haze(c,vP),1.);
}`;
// the cut face of the cross-section: every buried layer drawn from the same columns
export const wallV = COMMON + /* glsl */`varying vec3 vP; varying vec3 vT; void main(){ float x=position.x+uOrg.x; vec2 p=vec2(x,uCut); float h=hAt(p)+wave(p); vec4 B=mixAt(tB,tMB,p,gw(p)); float l=B.y*B.y*1.2; vT=vec3(h-l+B.x*B.x*16.,h-l,h); vP=vec3(x,mix(-24.,h+.05,position.y),uCut); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
export const wallF = COMMON + LIT + LAYERS + /* glsl */`varying vec3 vP; varying vec3 vT; void main(){ float d=max(0.,vT.x-vP.y)+.05,l=smoothstep(-.02,.05,vP.y-vT.y)*.6; ground(vP,vec3(0.,.02,1.),d,l,.4,step(vT.z-vP.y,.06),0.,vec4(0.)); vec3 n=normalize(vec3(0.,0.,1.)+gNrm*1.1); float e=vT.z-vP.y; vec3 V=vec3(0.,0.,1.); float s=.45+.55*shadow(vP+vec3(0.,0.,.4),V); vec3 c=gAlb*(uSunC*(max(dot(n,uSun),0.)*s+.10)+skyAmb(n)*uShI.w); c*=mix(.55,1.,exp(-e*.07)); gl_FragColor=vec4(haze(c,vP),1.); }`;
export const depthTerrainV = COMMON + /* glsl */`attribute vec3 aN; varying float vZ; void main(){ vec2 g=spot(position.xy,aN); vZ=g.y; gl_Position=projectionMatrix*viewMatrix*vec4(g.x,hAt(g),g.y,1.); }`;
export const depthF = /* glsl */`uniform float uCut; varying float vZ; void main(){ if(vZ>uCut) discard; gl_FragColor=vec4(1.); }`;
// ---- rocks, clods, turf slabs ----
const BODY = /* glsl */`
attribute vec4 iP,iQ,iS,iC; vec3 rot(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
vec3 bodyP(){ float sz=iP.w*(1.-smoothstep(.75,1.,distance(iP.xyz,uCam)/(26.+iP.w*330.)))*clamp((uTime-iC.w)*1.6,0.,1.); vec3 p=iP.xyz+rot(iQ,position*iS.xyz*sz); float g=hAt(iP.xz); p.y+=wave(iP.xz)*(1.-smoothstep(iP.w,iP.w+1.5,iP.y-g)); return p; }`;
export const bodyV = COMMON + BODY + /* glsl */`
#ifdef SLAB
attribute float aTop; varying float vTop;
#endif
varying vec3 vP,vO,vN,vON; varying vec4 vC; varying float vA; void main(){ vec3 p=bodyP(); vP=p; vO=position*iS.xyz*iP.w+iS.w*7.; vON=normal; vN=rot(iQ,normalize(normal/iS.xyz)); vC=vec4(iC.xyz,iS.w); vA=clamp((p.y-hAt(p.xz))/(iP.w*.9)+.35,.25,1.);
#ifdef SLAB
vTop=aTop;
#endif
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const bodyF = COMMON + LIT + LAYERS + /* glsl */`varying vec3 vP,vO,vN,vON; varying vec4 vC; varying float vA; uniform vec3 uSoil,uDeep;
#ifdef SLAB
varying float vTop;
#endif
void main(){ if(vP.z>uCut) discard; vec3 a=abs(vON); vec2 uv=a.y>a.x&&a.y>a.z?vO.xz:a.x>a.z?vO.zy:vO.xy; float L,k; vec3 tint;
#ifdef ROCK
  L=4.; k=uLay[4].x*1.7; tint=uLay[4].yzw;
#elif defined(SLAB)
  bool top=vTop>.5; L=top?0.:1.; k=top?uLay[0].x*1.4:uLay[1].x*1.8; tint=top?uLay[0].yzw*1.15:uLay[1].yzw*1.8;
#else
  L=5.; k=uLay[5].x*2.2; tint=mix(uLay[5].yzw,uLay[5].yzw*uDeep/max(uSoil,.01),vC.x*.8);
#endif
  vec3 al=texture(tLA,vec3(uv*k,L)).rgb*tint; vec3 t=texture(tLN,vec3(uv*k,L)).xyz; vec3 N0=normalize(vN); vec3 T=dFdx(vP); T=dot(T,T)>1e-14?normalize(T):vec3(1.,0.,0.); vec3 Bt=cross(N0,T); vec3 n=normalize(N0+(T*(t.x*2.-1.)+Bt*(t.y*2.-1.))*.8);
#ifdef ROCK
  float dirt=smoothstep(.45,.75,t.z*.35+vC.x+N0.y*.12); al=mix(al*(.72+.56*vC.w),mix(uSoil,uDeep,.5)*(.7+.6*t.z),dirt*.8);
#else
  al*=.78+.42*vC.w;
#endif
  al=mix(al,al*.16,vC.z); gAlb=al*(1.-.4*uWet); gRgh=mix(.85,.35,uWet); float sh=shadow(vP,N0)*plume(vP); vec3 c=lit(vP,N0,n,vA*(.75+.35*t.z),sh); c+=vec3(3.4,.8,.13)*vC.y*vC.y*(1.2-t.z);
  gl_FragColor=vec4(haze(c,vP),1.); }`;
export const depthBodyV = COMMON + BODY + /* glsl */`varying float vZ; void main(){ vec3 p=bodyP(); vZ=p.z; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
// ---- grass blades: planted by the graphics card, bent by wind and blast, gone where the turf is gone ----
export const grassV = COMMON + /* glsl */`
uniform vec3 uBlade,uDry; uniform float uDryN; uniform vec4 uField; uniform vec4 uPush[3]; attribute vec4 aG; varying vec3 vP; varying vec3 vC; varying vec3 vN;
void main(){ vec2 c=uField.xy, w=vec2(uField.z*2.); vec2 xz=mod(aG.xy*w-c+w*.5,w)-w*.5+c; float r=distance(xz,c)/uField.z; float gww=gw(xz); vec4 B=mixAt(tB,tMB,xz,gww),C=mixAt(tC,tMC,xz,gww); float in_=step(xz.y,uCut-.1);
  float keep=smoothstep(.45,.7,B.w-B.y*1.5)*(1.-smoothstep(.25,.6,max(max(C.r,C.b),C.a)+aG.w*.2-.1))*(1.-smoothstep(.62,1.,r+aG.w*.2))*in_; if(keep<.02){ gl_Position=vec4(2.,2.,2.,1.); return; }
  float bi=position.z, h1=fract(aG.z*7.13+bi*.618), h2=fract(aG.w*5.37+bi*.381), y=position.y, ht=(.12+.20*aG.w)*(.6+.6*h2)*keep*uField.w, an=(aG.z+h1)*6.283; vec2 od=vec2(cos(an),sin(an)), sd=vec2(-od.y,od.x); vec2 rt=xz+od*(.02+.10*h2); vec3 p=vec3(rt.x,hAt(xz)+wave(xz)-.015,rt.y);
  vec2 bend=od*(.25+.55*h1)+vec2(.35,.15)*(sin(uTime*1.7+xz.x*.23+xz.y*.17)*.5+.5)*.45+.08*vec2(sin(uTime*5.+xz.x*1.7+bi),cos(uTime*4.3+xz.y*1.9+bi));
  for(int i=0;i<3;i++){ vec4 q=uPush[i]; if(q.w<=0.)continue; vec2 d=xz-q.xy; float l=length(d)+.01,a=q.z-l; float f=q.w*exp(-l*.03)*(a>0.?exp(-a*.09):exp(a*.8)); bend+=d/l*f; }
  float bl=length(bend), cd=distance(p,uCam); bend*=min(1.,1.15/max(bl,.01)); p.xz+=sd*position.x*max(.0065,cd*.00062)*(1.-y*.85); p.xz+=bend*y*y*ht; p.y+=ht*y*(1.-.35*min(bl,1.4)*y);
  vP=p; vN=normalize(vec3(bend.x*.6,1.,bend.y*.6)); vC=mix(uBlade*.42,mix(uBlade,uDry,step(1.-uDryN,fract(aG.w*7.3+bi*.27))),y*.85+.15); vC=mix(vC,vec3(.012),B.z*.9); vC*=.75+.5*h2; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const grassF = COMMON + LIT + /* glsl */`varying vec3 vP,vC,vN; void main(){ vec3 V=normalize(uCam-vP); float sh=shadow(vP,vec3(0.,1.,0.))*plume(vP); float tr=pow(max(dot(-V,uSun),0.),3.)*.9; vec3 al=vC*(1.-.35*uWet); vec3 c=al*(uSunC*sh*(max(dot(normalize(vN),uSun),0.)*.85+.12+tr)+skyAmb(vN)*uShI.w*.9)+blastLight(vP,vec3(0.,1.,0.))*al; gl_FragColor=vec4(haze(c,vP),1.); }`;
// ---- grit: thousands of ballistic crumbs, flown entirely in the vertex shader ----
export const gritV = COMMON + /* glsl */`
attribute vec4 iA,iB; attribute vec4 iD; uniform float uNow,uG; uniform vec3 uSoil,uDeep,uRock; varying vec2 vQ; varying vec3 vC,vP; varying float vS;
void main(){ float age=uNow-iA.w, life=iD.x; if(age<0.||age>life){ gl_Position=vec4(2.,2.,2.,1.); return; } float k=iD.y, t=min(age,iD.z), e=exp(-k*t); vec3 v0=iB.xyz, G=vec3(0.,-uG/k,0.); vec3 p=iA.xyz+(v0-G)*(1.-e)/k+G*t, v=(v0-G)*e+G; bool down=age>=iD.z; float s=iB.w*(down?1.-smoothstep(life-1.2,life,age):1.);
  if(down){ p.y=hAt(p.xz)+s*.4; v=vec3(0.); } vec4 c=viewMatrix*vec4(p,1.); vec3 vv=(viewMatrix*vec4(v,0.)).xyz; float sp=length(vv.xy); vec2 d=sp>.5?vv.xy/sp:vec2(cos(iA.x*9.),sin(iA.x*9.)); float st=1.+min(sp*.030/s*.35,3.2); s=max(s,-c.z*.0009); c.xy+=(d*position.x*st+vec2(-d.y,d.x)*position.y)*s; vQ=position.xy*vec2(1.,1.); vS=fract(iD.w*17.); vP=p; vC=mix(mix(uSoil,uDeep,smoothstep(.1,.6,iD.w)),uRock*.62,smoothstep(.82,.88,iD.w))*(.65+.6*vS); gl_Position=projectionMatrix*c; if(p.z>uCut) gl_Position=vec4(2.,2.,2.,1.); }`;
export const gritF = COMMON + LIT + /* glsl */`varying vec2 vQ; varying vec3 vC,vP; varying float vS; void main(){ float a=atan(vQ.y,vQ.x),r=length(vQ); if(r>.72+.2*sin(a*3.+vS*20.)+.1*sin(a*7.+vS*50.)) discard; vec3 n=normalize(vec3(vQ.x,.55+vQ.y,.4)); vec3 c=vC*(uSunC*(max(dot(n,uSun),0.)*.75+.15)+skyAmb(vec3(0.,1.,0.))*uShI.w*.9)+blastLight(vP,vec3(0.,1.,0.))*vC; gl_FragColor=vec4(haze(c,vP),1.); }`;
// ---- puffs: smoke, dust, dirt sprays and fire from one baked atlas lit from six sides ----
export const puffV = COMMON + /* glsl */`
attribute vec4 iA,iB,iC; varying vec2 vU,vR; varying vec4 vB,vC; varying vec3 vP,vL; varying float vUp;
void main(){ float cr=cos(iB.x),sr=sin(iB.x); vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),F=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); vec2 q=vec2(position.x*cr-position.y*sr,position.x*sr+position.y*cr); vec3 p=iA.xyz+(R*q.x+U*q.y)*iA.w; vP=p; float f=floor(iB.y+.5); vec2 cell=vec2(mod(f,4.),floor(f/4.)); vU=(cell+vec2(position.x*.5+.5,.5-position.y*.5)*.984+.008)*.25;
  vec3 l=vec3(dot(uSun,R),dot(uSun,U),dot(uSun,F)); vL=vec3(l.x*cr+l.y*sr,-l.x*sr+l.y*cr,l.z); vec2 up=vec2(U.y*sr,U.y*cr); vR=up; vB=iB; vC=iC; vUp=q.y; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const puffF = COMMON + LIT + /* glsl */`uniform sampler2D tSA,tSB; varying vec2 vU,vR; varying vec4 vB,vC; varying vec3 vP,vL; varying float vUp;
vec3 hot(float t){ return vec3(1.5,.26,.02)*smoothstep(.22,.7,t)*t*1.7+vec3(2.0,.72,.12)*smoothstep(.45,1.15,t)*t*1.5+vec3(2.2,1.9,1.35)*smoothstep(1.0,2.0,t)*t*1.8; }
void main(){ vec4 A=texture(tSA,vU),B=texture(tSB,vU); float al=B.b, er=vC.w; al=smoothstep(er,er+.32+.5*(1.-er),al+ (A.b-.5)*.12*step(.01,er)); al*=vB.z; if(al<.004) discard; float gy=vP.y-hAt(vP.xz); al*=smoothstep(-.05,.35+vB.z*.6,gy); float cd=distance(vP,uCam); al*=smoothstep(.8,5.,cd); if(al<.004) discard;
  vec3 s=vL*vL; float tr=mix(.75,.12,B.b); float L=(vL.x>0.?A.r:A.g)*s.x+(vL.y>0.?A.b:B.r)*s.y+(vL.z>0.?B.g:tr)*s.z; float up=mix(B.g,vR.y>0.?A.b:B.r,.5)+.12*vR.x*(A.r-A.g);
  float dk=smoothstep(-.4,1.,vUp)*.25+.75; L=mix(L,L*L*1.35,.7); vec3 c=vC.rgb*(uSunC*L*1.12*dk+skyAmb(vec3(0.,.55,0.))*uShI.w*(.2+.8*up*up*1.2)); c+=blastLight(vP,vec3(0.,0.,0.))*vC.rgb*1.1*(.25+B.g*B.g*1.4);
  if(uShI.w>0.) c=haze(c,vP); vec3 e=vec3(0.); if(vB.w>.02){ float t=vB.w*(2.05-B.g*1.95+(A.b-A.r)*.35)*smoothstep(.05,.75,B.b); e=hot(t)*1.35; c*=exp(-vB.w*1.5); } gl_FragColor=vec4((c+e)*al,al*mix(1.,.72,clamp(vB.w,0.,1.))); }`;
export const plumeV = /* glsl */`attribute vec4 iA,iB,iC; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ float cr=cos(iB.x),sr=sin(iB.x); vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); vec2 q=vec2(position.x*cr-position.y*sr,position.x*sr+position.y*cr); float f=floor(iB.y+.5); vU=(vec2(mod(f,4.),floor(f/4.))+vec2(position.x*.5+.5,.5-position.y*.5))*.25; vB=iB; vE=iC.w; gl_Position=projectionMatrix*viewMatrix*vec4(iA.xyz+(R*q.x+U*q.y)*iA.w,1.); }`;
export const plumeF = /* glsl */`uniform sampler2D tSB; varying vec2 vU; varying vec4 vB; varying float vE; void main(){ float a=smoothstep(vE,vE+.5,texture(tSB,vU).b)*vB.z*.75; gl_FragColor=vec4(a,a,a,a); }`;
// ---- sky ----
export const skyV = /* glsl */`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`;
export const skyF = /* glsl */`uniform vec3 uSun,uSunC,uZen,uHor; uniform vec4 uSky; uniform float uTime; varying vec3 vD;
float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }
void main(){ vec3 d=normalize(vD); float y=max(d.y,0.),g=max(dot(d,uSun),0.); vec3 c; if(uSky.y<.5){ vec2 s=d.xz/(1.+abs(d.y)); vec2 q=s*190.; float st=h2(floor(q)); vec2 f=fract(q)-.5; c=vec3(1.)*smoothstep(.988,1.,st)*smoothstep(.35,.0,length(f))*1.3*step(0.,d.y); c+=uSunC*smoothstep(.99985,.99992,g)*30.+uSunC*pow(g,900.)*.9; }
  else { c=mix(uHor,uZen,1.-exp(-y*3.4)); c=mix(c,uHor*1.04,exp(-y*11.)); c+=mix(uSunC*(pow(g,5.)*.055+pow(g,60.)*.16+pow(g,900.)*1.2),vec3(.30,.42,.62)*(pow(g,14.)*.5+pow(g,200.)*.9),uSky.w)+uSunC*smoothstep(.99985,.99994,g)*40.;
    if(d.y>.015&&uSky.x>0.){ vec2 p=d.xz/(d.y+.09)*.85+vec2(uTime*.004,0.); float n=fb(p*1.15+fb(p*.8)*.55); float cv=smoothstep(1.-uSky.x*.95,1.28-uSky.x*.72,n+.22); float n2=fb((p+uSun.xz*.14)*1.15+fb((p+uSun.xz*.14)*.8)*.55); float li=clamp(.62+(n-n2)*3.2,0.,1.); vec3 cl=mix(uZen*.55+uHor*.42,uSunC*.36+uHor*.62,li)+uSunC*pow(g,8.)*.25; c=mix(c,cl,cv*.86*smoothstep(.015,.16,d.y)); } }
  c=mix(c,c*vec3(.34,.37,.41),uSky.z); gl_FragColor=vec4(c,1.); }`;
// ---- finishing: glow, blast ripple in the air, film curve ----
export const fsV = /* glsl */`varying vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
export const downF = /* glsl */`uniform sampler2D tS; uniform vec2 uPx; uniform float uFirst; varying vec2 vUv; vec3 s(vec2 o){ vec3 c=min(texture(tS,vUv+o*uPx).rgb,vec3(24.)); if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.25,3.,l); c/=1.+l*.08; } return c; } void main(){ vec3 c=s(vec2(0.))*.25; c+=(s(vec2(1,1))+s(vec2(-1,1))+s(vec2(1,-1))+s(vec2(-1,-1)))*.125+(s(vec2(2,0))+s(vec2(-2,0))+s(vec2(0,2))+s(vec2(0,-2)))*.0625; gl_FragColor=vec4(c,1.); }`;
export const upF = /* glsl */`uniform sampler2D tS,tT; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); for(int y=-1;y<2;y++)for(int x=-1;x<2;x++) c+=texture(tS,vUv+vec2(x,y)*uPx).rgb*(x==0?2.:1.)*(y==0?2.:1.)/16.; gl_FragColor=vec4(c*.9+texture(tT,vUv).rgb,1.); }`;
export const finalF = /* glsl */`uniform sampler2D tS,tG; uniform vec4 uRing[3]; uniform float uAsp,uExp,uFlash,uT; varying vec2 vUv;
vec3 film(vec3 x){ x*=.76; { float m=max(x.r,max(x.g,x.b)); x=mix(x,vec3(m),smoothstep(1.4,9.,m)*.5); } x=max(vec3(0.),mix(vec3(dot(x,vec3(.25,.6,.15))),x,1.10)); x=pow(x*1.55,vec3(1.10))/1.55; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ vec2 u=vUv; for(int i=0;i<3;i++){ vec4 r=uRing[i]; if(r.w<=0.)continue; vec2 d=(vUv-r.xy)*vec2(uAsp,1.); float l=length(d),w=.022+r.z*.09; float e=(l-r.z)/w; u-=d/max(l,.001)*vec2(1./uAsp,1.)*min(exp(-e*e)*r.w*.016,l*.22); } vec3 c=texture(tS,u).rgb+texture(tG,u).rgb*.085; c+=uFlash*vec3(1.,.9,.72); c*=uExp; c=film(c); float v=distance(vUv,vec2(.5)); c*=1.-.32*v*v; c=pow(c,vec3(1./2.2)); float n=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(c+(n-.5)*.014,1.); }`;
