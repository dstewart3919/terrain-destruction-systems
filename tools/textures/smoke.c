// 16 lit puffs (256px each): optical depth along six axes -> light from right,left,top | bottom,front,alpha
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#include <string.h>
#define V 144
#define P 256
static float D[V][V][V],L[6][V][V][V];
static inline uint32_t hsh(int x,int y,int z,int s){uint32_t h=x*374761393u+y*668265263u+z*2147483647u*3u+s*2246822519u;h^=z*1103515245u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static inline float hf(uint32_t h){return (h&0xffffff)/16777216.f;}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static float vn(float x,float y,float z,int s){int X=floorf(x),Y=floorf(y),Z=floorf(z);float u=x-X,v=y-Y,w=z-Z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);float r=0;for(int k=0;k<8;k++)r+=hf(hsh(X+(k&1),Y+((k>>1)&1),Z+(k>>2),s))*((k&1)?u:1-u)*((k&2)?v:1-v)*((k&4)?w:1-w);return r*2-1;}
static float wl(float x,float y,float z,int s){int X=floorf(x),Y=floorf(y),Z=floorf(z);float b=9;for(int k=-1;k<2;k++)for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){uint32_t h=hsh(X+i,Y+j,Z+k,s);float dx=X+i+hf(h)-x,dy=Y+j+hf(h*7919u)-y,dz=Z+k+hf(h*104729u)-z,d=dx*dx+dy*dy+dz*dz;if(d<b)b=d;}return sqrtf(b);}
#define HP 1024
static float c6[HP][HP][6];
static uint32_t r=1;
#define RN() (r^=r<<13,r^=r>>17,r^=r<<5,(r>>8)*(1.f/16777216.f))
// thrown dirt painted at 4x size: strings of ragged clods and grit in a fan, back to front, each clod lit from six sides
typedef struct{float x,y,z,R,a,t;int s;}Cl;static Cl cc[60000];static int cmp(const void*a,const void*b){float d=((Cl*)a)->z-((Cl*)b)->z;return d<0?-1:d>0;}
static void burst(int q,uint8_t*A,uint8_t*B,int W){memset(c6,0,sizeof c6);r=q*7919+13;int n=0;int ns=30+RN()*16;
 for(int i=0;i<ns;i++){float az=RN()*6.2832f,sp=.06f+.60f*powf(RN(),.7f),len=(.75f+1.0f*RN())*(1.12f-.4f*sp),dx=cosf(az)*sp,dz=sinf(az)*sp,cv=(RN()-.5f)*.5f;int nb=420+RN()*700;float fat=.6f+.9f*RN()*RN();
  for(int k=0;k<nb&&n<59000;k++){float t=powf(RN(),.8f),l=t*len;float j=.012f+.085f*powf(t,1.6f);float gx=(RN()+RN()+RN()-1.5f),gy=(RN()+RN()-1),gz=(RN()+RN()+RN()-1.5f);float b=RN();Cl*c=&cc[n++];c->x=dx*l+gx*j*1.3f+cv*l*l*dx;c->y=-.95f+l+gy*j;c->z=dz*l+gz*j;c->R=(b>.985f?.017f+.02f*RN():b>.85f?.008f+.009f*RN():.0026f+.0045f*RN())*fat;c->a=1;c->t=t;c->s=RN()*9999;
   if(RN()<.055f){c=&cc[n++];*c=cc[n-2];c->R=.05f+.10f*RN()*(.4f+t);c->a=.17f*(1.15f-t);c->s=-1;}}}
 qsort(cc,n,sizeof(Cl),cmp);
 for(int i=0;i<n;i++){Cl*c=&cc[i];float X=(c->x+1)*.5f*HP,Y=(1-(c->y+1)*.5f)*HP,R=c->R*.5f*HP;if(R<.7f)R=.7f;int I=R*1.35f+1;float rad=sqrtf(c->x*c->x+c->z*c->z),in=cl(1-c->t*1.05f,0,1);float oc=.42f+.58f*cl(.5f+c->z*1.1f+rad*.35f-in*.25f,0,1);float sr=cl(.55f+c->x*.9f,.18,1),sl=cl(.55f-c->x*.9f,.18,1),su=cl(.35f+.75f*c->t,.2,1),sd=cl(1-.7f*c->t,.15,1);
  for(int b=-I;b<=I;b++)for(int a=-I;a<=I;a++){int x=X+a,y=Y+b;if(x<8||y<8||x>=HP-8||y>=HP-1)continue;float ex=(x+.5f-X)/R,ey=(y+.5f-Y)/R,d=sqrtf(ex*ex+ey*ey),al;float nx=ex,ny=-ey,nz;
   if(c->s<0){al=c->a*cl(1-d,0,1);nz=.7f;nx*=.4f;ny*=.4f;}else{if(R>2.5f)d+=.55f*vn(ex*1.6f+c->s,ey*1.6f,c->s*.37f,3)+.25f*vn(ex*4+c->s,ey*4,c->s*.37f,4);al=cl((1-d)*R+.5f,0,1);nz=sqrtf(cl(1-d*d,0,1));if(R>2.5f){nx+=.5f*vn(ex*2.5f+c->s,ey*2.5f,3,5);ny+=.5f*vn(ex*2.5f+c->s,ey*2.5f,9,6);}}
   if(al<=0)continue;float L[5]={(.3f+.7f*cl(nx+.25f,0,1))*sr,(.3f+.7f*cl(-nx+.25f,0,1))*sl,(.3f+.7f*cl(ny+.25f,0,1))*su,(.3f+.7f*cl(-ny+.25f,0,1))*sd,.35f+.65f*nz};float*p=c6[y][x];for(int m=0;m<5;m++)p[m]=p[m]*(1-al)+al*cl(L[m]*oc,0,1);p[5]=p[5]*(1-al)+al;}}
 for(int py=0;py<P;py++)for(int px=0;px<P;px++){float s[6]={0};int f=HP/P;for(int b=0;b<f;b++)for(int a=0;a<f;a++)for(int m=0;m<6;m++)s[m]+=c6[py*f+b][px*f+a][m];float iv=s[5]>1e-3f?1/s[5]:0;int o=(((q>>2)*P+py)*W+(q&3)*P+px)*3;for(int m=0;m<3;m++)A[o+m]=255*cl(s[m]*iv,0,1);for(int m=0;m<2;m++)B[o+m]=255*cl(s[3+m]*iv,0,1);B[o+2]=255*cl(s[5]/(f*f),0,1);}}
int main(){int W=P*4;uint8_t*A=calloc(W*W,3),*B=calloc(W*W,3);
 for(int q=0;q<16;q++){int kind=q<8?0:q<12?1:2;int s=q*131+7;
  #pragma omp parallel for
  for(int z=0;z<V;z++)for(int y=0;y<V;y++)for(int x=0;x<V;x++){float X=(x+.5f)/V*2-1,Y=(y+.5f)/V*2-1,Zz=(z+.5f)/V*2-1;float r=sqrtf(X*X+Y*Y+Zz*Zz),d=0;if(r<1){
    if(kind==0){// cauliflower billow
      float wx=X+.12f*vn(X*3,Y*3,Zz*3,s+50),wy=Y+.12f*vn(X*3,Y*3,Zz*3,s+51),wz=Zz+.12f*vn(X*3,Y*3,Zz*3,s+52);
      float b=1-wl(wx*1.9f+9,wy*1.9f+9,wz*1.9f+9,s),b2=1-wl(wx*4.2f+9,wy*4.2f+9,wz*4.2f+9,s+1),b3=1-wl(wx*9+9,wy*9+9,wz*9+9,s+2),n=vn(X*17,Y*17,Zz*17,s+3);
      float e=.80f-r+ (b-.45f)*.62f+(b2-.45f)*.27f+(b3-.45f)*.13f+n*.02f;d=ss(.0,.16,e-.08f)*ss(1.,.88,r)*1.0f;}
    else if(kind==1){// wispy dust
      float a=vn(X*1.7f,Y*1.7f,Zz*1.7f,s),b=vn(X*3.6f+a,Y*3.6f,Zz*3.6f+a,s+1),c=vn(X*8+b,Y*8,Zz*8,s+2),e=vn(X*17,Y*17,Zz*17,s+3),g=vn(X*34,Y*34,Zz*34,s+4);float f=a*.5f+b*.3f+c*.17f+e*.09f+g*.045f;d=ss(-.12,.55,f+.42f-r*.75f)*ss(1.,.72,r)*.42f;}
   }D[z][y][x]=d;}
  if(kind==2){burst(q,A,B,W);continue;}
  float k0=kind==0?26.f:kind==1?13.f:30.f,dt=2.f/V;
  for(int a=0;a<V;a++)for(int b=0;b<V;b++){float t;
   #define SW(I,E) t=0;for(int c=0;c<V;c++){float*d=&E(c,D),*l=&E(c,L[I]);t+=*d*dt*.5f;*l=.62f*expf(-t*k0*.42f)+.38f*expf(-t*k0*.11f);t+=*d*dt*.5f;}
   #define XR(c,M) M[a][b][V-1-c]
   #define XL(c,M) M[a][b][c]
   #define YT(c,M) M[a][V-1-c][b]
   #define YB(c,M) M[a][c][b]
   #define ZF(c,M) M[V-1-c][a][b]
   SW(0,XR) SW(1,XL) SW(2,YT) SW(3,YB) SW(4,ZF)}
  for(int py=0;py<P;py++)for(int px=0;px<P;px++){float fx=(px+.5f)/P*V-.5f,fy=(P-py-.5f)/P*V-.5f;int x0=cl(floorf(fx),0,V-2),y0=cl(floorf(fy),0,V-2);float u=cl(fx-x0,0,1),v=cl(fy-y0,0,1),T=1,c[5]={0};
   for(int z=V-1;z>=0&&T>.004f;z--){float w[4]={(1-u)*(1-v),u*(1-v),(1-u)*v,u*v};float d=0;for(int k=0;k<4;k++)d+=w[k]*D[z][y0+(k>>1)][x0+(k&1)];if(d<1e-4f)continue;float a=1-expf(-d*dt*k0);for(int m=0;m<5;m++){float l=0;for(int k=0;k<4;k++)l+=w[k]*L[m][z][y0+(k>>1)][x0+(k&1)];c[m]+=T*a*l;}T*=1-a;}
   float al=1-T,iv=al>1e-3f?1/al:0;int o=(((q>>2)*P+py)*W+(q&3)*P+px)*3;for(int m=0;m<3;m++)A[o+m]=255*cl(c[m]*iv,0,1);for(int m=0;m<2;m++)B[o+m]=255*cl(c[3+m]*iv,0,1);B[o+2]=255*al;}
 }
 // bleed colour outwards into empty texels so filtering has no dark rims
 for(int it=0;it<24;it++)for(int y=0;y<W;y++)for(int x=0;x<W;x++){int o=(y*W+x)*3;if(B[o+2]||A[o]||B[o+1])continue;int n=0,s[5]={0};for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int X=x+i,Y=y+j;if(X<0||Y<0||X>=W||Y>=W||X/P!=x/P||Y/P!=y/P)continue;int p=(Y*W+X)*3;if(A[p]||B[p+1]){n++;s[0]+=A[p];s[1]+=A[p+1];s[2]+=A[p+2];s[3]+=B[p];s[4]+=B[p+1];}}if(n){A[o]=s[0]/n;A[o+1]=s[1]/n;A[o+2]=s[2]/n;B[o]=s[3]/n;B[o+1]=s[4]/n;}}
 FILE*f=fopen("smokeA.ppm","wb");fprintf(f,"P6\n%d %d\n255\n",W,W);fwrite(A,1,W*W*3,f);fclose(f);f=fopen("smokeB.ppm","wb");fprintf(f,"P6\n%d %d\n255\n",W,W);fwrite(B,1,W*W*3,f);fclose(f);}
