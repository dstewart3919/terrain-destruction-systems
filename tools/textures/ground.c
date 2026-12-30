// Tileable ground layers: colour + height. gcc -O3 -march=native -ffast-math ground.c -lm
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <stdint.h>
#define S 1024
#define SS (S*S)
static float H[SS], C[SS][3], T[SS], T2[SS];
static uint32_t rs=1; static inline float rnd(){rs^=rs<<13;rs^=rs>>17;rs^=rs<<5;return (rs>>8)*(1.f/16777216.f);} static float rr(float a,float b){return a+(b-a)*rnd();}
static inline uint32_t hsh(int x,int y,int s){uint32_t h=x*374761393u+y*668265263u+s*2246822519u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static inline float hf(int x,int y,int s){return (hsh(x,y,s)&0xffffff)/16777216.f;}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline float mixf(float a,float b,float t){return a+(b-a)*t;}
static float gn(float x,float y,int P,int s){int X=floorf(x),Y=floorf(y);float fx=x-X,fy=y-Y,u=fx*fx*fx*(fx*(fx*6-15)+10),v=fy*fy*fy*(fy*(fy*6-15)+10),r[4];
 for(int k=0;k<4;k++){int ix=X+(k&1),iy=Y+(k>>1);float a=hf(((ix%P)+P)%P,((iy%P)+P)%P,s)*6.2831853f;r[k]=cosf(a)*(fx-(k&1))+sinf(a)*(fy-(k>>1));}
 return 1.5f*mixf(mixf(r[0],r[1],u),mixf(r[2],r[3],u),v);}
static float fbm(float x,float y,int P,int o,float g,int s){float a=1,t=0,n=0;for(int i=0;i<o;i++){t+=a*gn(x*P,y*P,P,s+i*17);n+=a;a*=g;P*=2;}return t/n*1.6f;}
static void wor(float x,float y,int P,int s,float*f1,float*f2,uint32_t*id){x*=P;y*=P;int X=floorf(x),Y=floorf(y);float a=9,b=9;uint32_t I=0;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int ix=((X+i)%P+P)%P,iy=((Y+j)%P+P)%P;float dx=X+i+hf(ix,iy,s)-x,dy=Y+j+hf(ix,iy,s+7)-y,d=dx*dx+dy*dy;if(d<a){b=a;a=d;I=hsh(ix,iy,s+3);}else if(d<b)b=d;}*f1=sqrtf(a);*f2=sqrtf(b);*id=I;}
#define ID(x,y) ((((y)&(S-1))*S)+((x)&(S-1)))
static void blur(float*src,float*dst,int r){static float t[SS];float w=1.f/(2*r+1);
 for(int y=0;y<S;y++){float a=0;for(int k=-r;k<=r;k++)a+=src[ID(k,y)];for(int x=0;x<S;x++){t[y*S+x]=a*w;a+=src[ID(x+r+1,y)]-src[ID(x-r,y)];}}
 for(int x=0;x<S;x++){float a=0;for(int k=-r;k<=r;k++)a+=t[ID(x,k)];for(int y=0;y<S;y++){dst[y*S+x]=a*w;a+=t[ID(x,y+r+1)]-t[ID(x,y-r)];}}}
// a faceted stone: lowest of several tilted planes, z-buffered in
static void stone(float cx,float cy,float r,float base,float tall,const float*c,float dirt){
 int n=6+rnd()*5;float nx[14],ny[14],d[14];for(int i=0;i<n;i++){float a=(i+rr(-.3,.3))/n*6.2831853f;nx[i]=cosf(a);ny[i]=sinf(a);d[i]=rr(.72,1.);}
 float tx=rr(-.28,.28),ty=rr(-.28,.28),bev=rr(1.2,2.6),q=rr(.75,1.3),ang=rr(0,6.28),ca=cosf(ang),sa=sinf(ang);int R=r*1.4f+2;float t0=rr(.8,1.15);
 for(int j=-R;j<=R;j++)for(int i=-R;i<=R;i++){float px=(i+floorf(cx)-cx)/r,py=(j+floorf(cy)-cy)/r;float x=(px*ca+py*sa)*q,y=(-px*sa+py*ca)/q;
  float w=gn(px*2.3f+cx,py*2.3f+cy,4096,5)*.07f;float e=9;for(int k=0;k<n;k++){float v=d[k]-(nx[k]*x+ny[k]*y)+w;if(v<e)e=v;}if(e<=0)continue;
  float top=.62f+tx*x+ty*y,z=fminf(e*bev,top)+w*.6f;z=fmaxf(z,0);float hh=base+z*tall*r;int id=ID((int)floorf(cx)+i,(int)floorf(cy)+j);
  if(hh>H[id]){H[id]=hh;float g=t0*(.9f+.25f*gn(px*5+cx,py*5+cy,4096,9)+.12f*gn(px*13+cx,py*13+cy,4096,11));float dd=ss(.25,.0,z)*dirt;for(int k=0;k<3;k++)C[id][k]=mixf(c[k]*g,C[id][k]*.8f,dd);}}}
// soft crumb of soil
static void crumb(float cx,float cy,float r,float base,const float*c,float t0){int R=r*1.5f+2;float sd=rnd()*900;for(int j=-R;j<=R;j++)for(int i=-R;i<=R;i++){float px=(i+floorf(cx)-cx)/r,py=(j+floorf(cy)-cy)/r;float d=sqrtf(px*px+py*py)+.42f*gn(px*1.7f+sd,py*1.7f+sd,4096,3)+.16f*gn(px*5+sd,py*5+sd,4096,4);if(d>=1)continue;
  float z=sqrtf(1-d*d),hh=base+z*r*.75f;int id=ID((int)floorf(cx)+i,(int)floorf(cy)+j);if(hh>H[id]){H[id]=hh;float g=t0*(.82f+.3f*z);for(int k=0;k<3;k++)C[id][k]=c[k]*g;}}}
static void blade(float x,float y,float len,float w,float ang,float curl,float z0,float z1,const float*c){int n=len;for(int i=0;i<n;i++){float t=i/(float)n,ww=w*(1-t*t*.85f);x+=cosf(ang);y+=sinf(ang);ang+=curl/n;float z=z0+(z1-z0)*sinf(t*2.4f);int R=ww+1;for(int b=-R;b<=R;b++)for(int a=-R;a<=R;a++){float dx=floorf(x)+a-x,dy=floorf(y)+b-y,d=sqrtf(dx*dx+dy*dy)/ww;if(d>1)continue;float side=(dx*-sinf(ang)+dy*cosf(ang))/ww;float hh=z+1.2f*(1-fabsf(side));int id=ID((int)floorf(x)+a,(int)floorf(y)+b);if(hh>H[id]){H[id]=hh;float g=.72f+.42f*t+.18f*side;for(int k=0;k<3;k++)C[id][k]=c[k]*g;}}}}
static void out(const char*name,float nstr,float aoS,float aoL,float hscale){
 blur(H,T,4);blur(H,T2,22);float mn=1e9,mx=-1e9;for(int i=0;i<SS;i++){if(H[i]<mn)mn=H[i];if(H[i]>mx)mx=H[i];}
 // robust range
 static int hist[4096];memset(hist,0,sizeof hist);for(int i=0;i<SS;i++)hist[(int)(4095*(H[i]-mn)/(mx-mn+1e-6))]++;int a=0,lo=0,hi=4095;while((a+=hist[lo])<SS*.01)lo++;a=0;while((a+=hist[hi])<SS*.005)hi--;float L=mn+(mx-mn)*lo/4095,U=mn+(mx-mn)*hi/4095;
 uint8_t*A=malloc(SS*3),*N=malloc(SS*3);for(int y=0;y<S;y++)for(int x=0;x<S;x++){int i=y*S+x;float dx=(H[ID(x+1,y)]-H[ID(x-1,y)])*.5f*nstr,dy=(H[ID(x,y+1)]-H[ID(x,y-1)])*.5f*nstr,l=1/sqrtf(1+dx*dx+dy*dy);
  float ao=cl(1+(H[i]-T[i])*aoS,.45,1.15)*cl(1+(H[i]-T2[i])*aoL,.4,1.15);
  for(int k=0;k<3;k++){float v=cl(C[i][k]*ao,0,1);A[i*3+k]=255*powf(v,1/2.2f)+.5f;}
  N[i*3]=cl(127.5f-dx*l*127,0,255);N[i*3+1]=cl(127.5f-dy*l*127,0,255);N[i*3+2]=255*cl((H[i]-L)/(U-L),0,1);}
 char f[99];sprintf(f,"%s_a.ppm",name);FILE*o=fopen(f,"wb");fprintf(o,"P6\n%d %d\n255\n",S,S);fwrite(A,1,SS*3,o);fclose(o);sprintf(f,"%s_n.ppm",name);o=fopen(f,"wb");fprintf(o,"P6\n%d %d\n255\n",S,S);fwrite(N,1,SS*3,o);fclose(o);free(A);free(N);}
#define ALL for(int y=0;y<S;y++)for(int x=0;x<S;x++)
#define UV int i=y*S+x;float u=(x+.5f)/S,v=(y+.5f)/S;(void)i;
static void soilBase(const float*c0,const float*c1,int seed,float rough){ALL{UV float a=fbm(u,v,5,7,.55,seed),b=fbm(u,v,40,4,.65,seed+90);H[i]=a*9*rough+b*4.5f*rough;float t=cl(.5f+.55f*a+.3f*b,0,1);for(int k=0;k<3;k++)C[i][k]=mixf(c0[k],c1[k],t);}}
int main(){
 {// 0 turf seen from above
  rs=11;float d0[3]={.035,.028,.016},d1[3]={.07,.055,.03};soilBase(d0,d1,1,.8);
  for(int p=0;p<5;p++){int n=p<2?9000:15000;for(int q=0;q<n;q++){float x=rnd()*S,y=rnd()*S;float pt=fbm(x/S,y/S,4,4,.55,71);float dry=ss(-.35,1.25,pt*.45f+rr(-.55,.75));if(p<2)dry=cl(dry+.45f,0,1);float g=rr(.75,1.25)*(p<2?.62f:.75f+.1f*p);
    float c[3]={mixf(.088,.285,dry)*g,mixf(.135,.235,dry)*g,mixf(.034,.088,dry)*g};blade(x,y,rr(18,52),rr(1.2,2.5),rr(0,6.283),rr(-1.6,1.6),4+p*3.2f+pt*4,rr(7,15)+p*3.2f+pt*5,c);}}
  out("0turf",.42,.028,.016,1);}
 {// 1 dark crumbly topsoil
  rs=22;float a[3]={.05,.034,.021},b[3]={.115,.08,.05};soilBase(a,b,200,1.1);for(int q=0;q<5200;q++){float r=2.2f+16*powf(rnd(),5);float c[3]={.105,.072,.045};float x=rnd()*S,y=rnd()*S;crumb(x,y,r,H[ID((int)x,(int)y)]-r*.35f,c,rr(.62,1.25));}
  for(int q=0;q<90;q++){float g=rr(.8,1.2);float c[3]={.27f*g,.235f*g,.19f*g};float x=rnd()*S,y=rnd()*S;stone(x,y,rr(3,11),H[ID((int)x,(int)y)]-1.5f,.6,c,.9);}
  for(int q=0;q<150;q++){float c[3]={.2,.145,.085};float x=rnd()*S,y=rnd()*S,z=H[ID((int)x,(int)y)];blade(x,y,rr(30,130),rr(.8,1.7),rr(0,6.28),rr(-2.4,2.4),z+1,z+5,c);}
  out("1topsoil",.34,.03,.02,1);}
 {// 2 clay subsoil, cracked, a few embedded stones
  rs=33;float a[3]={.215,.128,.066},b[3]={.37,.245,.14};soilBase(a,b,300,.8);
  ALL{UV float wx=u+.012f*fbm(u,v,9,3,.5,41),wy=v+.012f*fbm(u,v,9,3,.5,42),f1,f2;uint32_t id;wor(wx,wy,13,50,&f1,&f2,&id);float cr=ss(.075,.0,f2-f1)*ss(-.35,.35,fbm(u,v,4,3,.5,77));wor(wx+.3f,wy,31,51,&f1,&f2,&id);cr=fmaxf(cr,.55f*ss(.07,.0,f2-f1)*ss(-.05,.4,fbm(u,v,6,3,.5,79)));H[i]-=cr*13;for(int k=0;k<3;k++)C[i][k]*=1-.55f*cr;}
  for(int q=0;q<2400;q++){float r=2+10*powf(rnd(),4);float c[3]={.33,.215,.12};float x=rnd()*S,y=rnd()*S;crumb(x,y,r,H[ID((int)x,(int)y)]-r*.45f,c,rr(.75,1.2));}
  for(int q=0;q<70;q++){float g=rr(.8,1.2);float c[3]={.34f*g,.29f*g,.225f*g};float x=rnd()*S,y=rnd()*S;stone(x,y,rr(4,20),H[ID((int)x,(int)y)]-3,.55,c,.8);}
  out("2clay",.34,.03,.018,1);}
 {// 3 rubble: broken rock in dirt
  rs=44;float a[3]={.13,.092,.06},b[3]={.23,.17,.115};soilBase(a,b,400,1);
  for(int q=0;q<9000;q++){float t=q/9000.f,r=t<.02?rr(34,62):t<.07?rr(18,36):t<.25?rr(9,18):t<.6?rr(4,9):rr(1.8,4);float g=rr(.72,1.22),w=rr(-.03,.03);float c[3]={(.335f+w)*g,.30f*g,(.25f-w)*g};float x=rnd()*S,y=rnd()*S;stone(x,y,r,mixf(-r*.1f,H[ID((int)x,(int)y)]*.35f,.75f),.62,c,.75);}
  out("3rubble",.33,.02,.012,1);}
 {// 4 fractured bedrock: tilted blocks in rough beds, few open joints
  rs=55;ALL{UV float wx=u+.045f*fbm(u,v,3,6,.55,61),wy=v+.04f*fbm(u,v,3,6,.55,62);float f1,f2,h=0,crk=0,tone=0;uint32_t id;int PX[4]={3,7,17,41};float A[4]={62,30,13,5},W[4]={.03,.035,.04,.05};
    for(int k=0;k<4;k++){// brick-like beds: rows of blocks with random joints
      int rows=PX[k]*2;float yy=wy*rows,ry=floorf(yy);int R=((int)ry%rows+rows)%rows;float fy=yy-ry;float off=hf(R,k,700);float xx=(wx+off)*PX[k],cx=floorf(xx);int X=((int)cx%PX[k]+PX[k])%PX[k];float jn=.25f*(hf(X,R,701+k)-.5f);float fx=xx-cx;int side=fx<.5f+jn;float a=hf(X*2+side,R,710+k),b=hf(X*2+side,R,720+k),c=hf(X*2+side,R,730+k);
      float lx=side?fx/(.5f+jn):(fx-.5f-jn)/(.5f-jn);h+=A[k]*((a-.5f)*.8f+(b-.5f)*(lx-.5f)*.9f+(c-.5f)*(fy-.5f)*.9f);tone+=(a-.5f)*.22f/(k+1);
      float ex=fminf(lx,1-lx)*(.5f)/1.f,ey=fminf(fy,1-fy)*.5f;float e=ss(W[k],0,fminf(ex,ey))*ss(.0,.55,fbm(u,v,5+k*3,4,.55,91+k)+.1f);crk=fmaxf(crk,e*(1-.24f*k));}
    float fb=fbm(u,v,6,9,.6,510),fine=fbm(u,v,70,4,.72,530),pit=ss(.25,.7,fbm(u,v,30,3,.6,560));h+=fb*34+fine*6-crk*20-pit*5;H[i]=h;float g=.9f+.3f*fb+.2f*fine+tone;float t=cl(.5f+fbm(u,v,5,6,.6,540)*1.1f,0,1);float c0[3]={.265,.24,.21},c1[3]={.42,.372,.31};float lich=ss(.35,.6,fbm(u,v,8,6,.62,580))*.35f;for(int k=0;k<3;k++)C[i][k]=mixf(mixf(c0[k],c1[k],t),.20f+.02f*k,lich)*g*(1-.6f*crk)*(1-.25f*pit);}
  static float t[SS];blur(H,t,1);for(int i=0;i<SS;i++)H[i]=mixf(H[i],t[i],.7f);
  out("4rock",.17,.014,.006,1);}
 {// 5 sand / regolith
  rs=66;ALL{UV float a=fbm(u,v,4,6,.5,610),b=fbm(u,v,90,3,.7,620);float w=v+.03f*fbm(u,v,5,3,.5,611);float rp=sinf(w*6.2831853f*22+2.2f*fbm(u,v,6,3,.5,613));rp=rp*.5f+.5f;rp=powf(rp,1.5f);H[i]=a*7+b*1.7f+rp*4.5f*ss(-.5,.4,fbm(u,v,3,3,.5,616));float t=cl(.5f+.5f*a+.25f*b,0,1);float g=.93f+.1f*rp;C[i][0]=mixf(.50,.63,t)*g;C[i][1]=mixf(.385,.495,t)*g;C[i][2]=mixf(.25,.335,t)*g;}
  for(int q=0;q<2600;q++){float r=1.2f+5*powf(rnd(),6);float g=rr(.6,1.15);float c[3]={.47f*g,.39f*g,.29f*g};float x=rnd()*S,y=rnd()*S;stone(x,y,r,H[ID((int)x,(int)y)]-r*.2f,.6,c,.5);}
  out("5sand",.42,.03,.02,1);}
}
