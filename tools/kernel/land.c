// How the land is made, compiled for speed. Same steps as before:
//   far()   a 3.2 km square rises while rivers cut into it
//   mid()   the whole land read off every 2.5 m, never changes: this is what you see far away
//   block() 160 m of near land every 31 cm: water cuts gullies, soil slides, materials settle
#include <math.h>
#include <stdint.h>
#include <string.h>
#ifdef PROF
__attribute__((import_module("env"),import_name("lap"))) void lap(int);
#else
#define lap(n)
#endif
#define EX(n) __attribute__((export_name(#n)))
typedef float f; typedef uint8_t u8;
#define FN 321
#define FC 10.f
#define FH 1600.f
#define N 513
#define NN (N*N)
#define CELL .3125f
#define HALF 80.f
#define W 321
#define LC .625f
#define LH 100.f
#define MN 1345
#define MC 2.5f
#define MH 1680.f
#define P 8
#define PW (N+2*P)
static inline f mn(f a,f b){return a<b?a:b;} static inline f mx(f a,f b){return a>b?a:b;} static inline int im(int a,int b){return a<b?a:b;} static inline int iM(int a,int b){return a>b?a:b;}
static inline f clamp(f x,f a,f b){return x<a?a:x>b?b:x;} static inline f mix(f a,f b,f t){return a+(b-a)*t;}
static inline f sm(f a,f b,f x){x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);} static inline f hyp(f a,f b){return __builtin_sqrtf(a*a+b*b);} static inline int fl(f x){return (int)__builtin_floorf(x);}
static inline uint32_t hs(int x,int y){uint32_t h=(uint32_t)x*374761393u+(uint32_t)y*668265263u;h=(h^(h>>13))*1274126177u;return h^(h>>16);} static inline f hash(int x,int y){return hs(x,y)*2.3283064e-10f;}
static f GX[256],GY[256];
static inline f noise(f x,f y){int X=fl(x),Y=fl(y);f a=x-X,b=y-Y,u=a*a*a*(a*(a*6-15)+10),v=b*b*b*(b*(b*6-15)+10);int A=hs(X,Y)&255,B=hs(X+1,Y)&255,C=hs(X,Y+1)&255,D=hs(X+1,Y+1)&255;
  f p=GX[A]*a+GY[A]*b,q=GX[B]*(a-1)+GY[B]*b,r=GX[C]*a+GY[C]*(b-1),t=GX[D]*(a-1)+GY[D]*(b-1),m=p+(q-p)*u;return (m+(r+(t-r)*u-m)*v)*1.55f;}
#define OCT(g) a*=g;{f q=x*1.62f+y*1.18f;y=y*1.62f-x*1.18f+7.3f;x=q+3.1f;}
// four at once: the octaves of one sum are worked out side by side
typedef float f4 __attribute__((vector_size(16))); typedef int32_t i4 __attribute__((vector_size(16))); typedef uint32_t u4 __attribute__((vector_size(16)));
static f GG[256][2];
static inline i4 hs4(u4 h){h=(h^(h>>13))*1274126177u;return (i4)((h^(h>>16))&255u);}
#define G4(H,gx,gy) f4 gx={GG[H[0]][0],GG[H[1]][0],GG[H[2]][0],GG[H[3]][0]},gy={GG[H[0]][1],GG[H[1]][1],GG[H[2]][1],GG[H[3]][1]};
static inline f4 noise4(f4 x,f4 y){i4 X=__builtin_convertvector(x,i4),Y=__builtin_convertvector(y,i4);f4 fx=__builtin_convertvector(X,f4),fy=__builtin_convertvector(Y,f4);i4 mx_=(i4)(fx>x),my=(i4)(fy>y);X+=mx_;Y+=my;f4 a=x-__builtin_convertvector(X,f4),b=y-__builtin_convertvector(Y,f4);
  f4 u=a*a*a*(a*(a*6.f-15.f)+10.f),v=b*b*b*(b*(b*6.f-15.f)+10.f);u4 hx=(u4)X*374761393u,hy=(u4)Y*668265263u,h0=hx+hy;i4 A=hs4(h0),B=hs4(h0+374761393u),C=hs4(h0+668265263u),D=hs4(h0+374761393u+668265263u);
  G4(A,ax,ay) G4(B,bx,by) G4(C,cx,cy) G4(D,dx,dy) f4 a1=a-1.f,b1=b-1.f,p=ax*a+ay*b,q=bx*a1+by*b,r=cx*a+cy*b1,t=dx*a1+dy*b1,m=p+(q-p)*u;return (m+(r+(t-r)*u-m)*v)*1.55f;}
static inline void oct4(f x,f y,f4*X,f4*Y){f px[4],py[4];for(int i=0;i<4;i++){px[i]=x;py[i]=y;f q=x*1.62f+y*1.18f;y=y*1.62f-x*1.18f+7.3f;x=q+3.1f;}*X=(f4){px[0],px[1],px[2],px[3]};*Y=(f4){py[0],py[1],py[2],py[3]};}
static f fbm(f x,f y,int o){if(o==5){f a=1,t=0,n=0;for(int i=0;i<o;i++){t+=a*noise(x,y);n+=a;OCT(.5f)}return t/n*1.25f;}f4 X,Y;oct4(x,y,&X,&Y);f4 n=noise4(X,Y);return o==4?(n[0]+n[1]*.5f+n[2]*.25f+n[3]*.125f)*(1.25f/1.875f):o==3?(n[0]+n[1]*.5f+n[2]*.25f)*(1.25f/1.75f):(n[0]+n[1]*.5f)*(1.25f/1.5f);}
static f ridge(f x,f y,int o){f4 X,Y;oct4(x,y,&X,&Y);f4 n=noise4(X,Y)*1.25f;n=(f4)((i4)n&0x7fffffff);i4 m=n>1.f;n=(f4)(((i4)n&~m)|((i4)(f4){1,1,1,1}&m));n=1.f-n;n*=n;return o==4?(n[0]+n[1]*.5f+n[2]*.25f+n[3]*.125f)/1.875f:o==3?(n[0]+n[1]*.5f+n[2]*.25f)/1.75f:(n[0]+n[1]*.5f)/1.5f;}

// ---- settings ----
static f S,TALL,WEAR,Gc,Gs,Gst,Ga,Go,Gn,st0,st2,GRASS; static int FORM,PHONE; enum{HILLS,VALLEY,CANYON,MESAS,CLIFFS,DUNES,RIVER,VOLCANO,CRATERS,PLAINS};
static const f Ffar[]={150,520,170,190,140,70,190,260,120,230},Flow[]={.30f,.05f,.55f,.35f,.4f,.5f,.22f,.35f,.6f,.06f},Fwear[]={1,1.1f,.8f,.75f,.85f,0,.9f,1,0,.6f},Fband[]={0,0,4.6f,5.2f,6,0,0,0,0,0};
static f far_[FN*FN],farS[FN*FN],par[16];
EX(params) f*params(void){return par;} EX(farP) f*farP(void){return far_;} EX(farSP) f*farSP(void){return farS;}
EX(setup) void setup(void){for(int i=0;i<256;i++){GX[i]=cosf(i/256.f*6.28318f);GY[i]=sinf(i/256.f*6.28318f);GG[i][0]=GX[i];GG[i][1]=GY[i];}FORM=par[0];S=par[1];TALL=par[2];WEAR=Fwear[FORM]*par[3];PHONE=par[4];Gc=par[5];Gs=par[6];Gst=par[7];Ga=par[8];Go=par[9];Gn=par[10];st0=par[11];st2=par[12];GRASS=par[13];}

// ---- rivers ----
#define RN (FN*FN)
static int rec[RN],ord[RN],off[RN+1],don[RN],att[RN]; static f len[RN],A_[RN],stp[RN],Rb[RN];
static u8 done_[NN]; static f hk[NN+2]; static int hi_[NN+2];
static void drain(f*h,int w){int n=w*w,m=0;memset(done_,0,n);
#define PUSH(k,i) {f K=k;int I_=i,c=++m;while(c>1){int p=c>>1;if(hk[p]<=K)break;hk[c]=hk[p];hi_[c]=hi_[p];c=p;}hk[c]=K;hi_[c]=I_;}
  for(int i=0;i<w;i++){int js[4]={i,(w-1)*w+i,i*w,i*w+w-1};for(int q=0;q<4;q++)if(!done_[js[q]]){done_[js[q]]=1;PUSH(h[js[q]],js[q])}}
  // hollows are filled through a plain queue beside the heap, which spares most of the sorting
  static int que[NN];int qa=0,qb=0;
  while(m||qa<qb){int i;if(qa<qb)i=que[qa++];else{i=hi_[1];f k=hk[m];int e=hi_[m--],p=1;for(;;){int c=p*2;if(c>m)break;if(c<m&&hk[c+1]<hk[c])c++;if(hk[c]>=k)break;hk[p]=hk[c];hi_[p]=hi_[c];p=c;}hk[p]=k;hi_[p]=e;}
    int x=i%w,y=i/w;for(int b=-1;b<2;b++)for(int a=-1;a<2;a++){int X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=w)continue;int j=Y*w+X;if(done_[j])continue;done_[j]=1;if(h[j]<=h[i]){h[j]=h[i]+1e-3f;que[qb++]=j;}else PUSH(h[j],j)}}}
typedef struct{int steps;f k,creep;const f*rise,*soft,*cap;int fill;f silt;}RO;
static f*rivers(f*h,int w,f dx,RO o){int n=w*w;const int D[8]={-1,1,-w,w,-w-1,-w+1,w-1,w+1};const f R2=1/(dx*1.41421f),R1=1/dx;f*R=h;
  for(int it=0;it<o.steps;it++){
    if(o.rise)for(int i=0;i<n;i++)h[i]+=o.rise[i];
    if(o.fill&&it%o.fill==0){R=Rb;for(int i=0;i<n;i++)R[i]=h[i]+.05f*hash(i,5+it);drain(R,w);for(int i=0;i<n;i++)h[i]+=(R[i]-h[i])*o.silt;}
    memset(off,0,sizeof(int)*(n+1));
    for(int y=0;y<w;y++)for(int x=0;x<w;x++){int i=y*w+x,b=i;f bs=0,bl=1;if(x&&y&&x<w-1&&y<w-1)for(int d=0;d<8;d++){f s=(R[i]-R[i+D[d]])*(d<4?R1:R2);if(s>bs){bs=s;b=i+D[d];bl=d<4?dx:dx*1.41421f;}}rec[i]=b;len[i]=bl;stp[i]=bs;if(b!=i)off[b+1]++;}
    for(int i=0;i<n;i++)off[i+1]+=off[i];memcpy(att,off,sizeof(int)*n);for(int i=0;i<n;i++)if(rec[i]!=i)don[att[rec[i]]++]=i;
    int q=0;for(int i=0;i<n;i++)if(rec[i]==i)ord[q++]=i;for(int p=0;p<q;p++){int i=ord[p];for(int k=off[i];k<off[i+1];k++)ord[q++]=don[k];}
    for(int i=0;i<n;i++)A_[i]=dx*dx;for(int p=n-1;p>=0;p--){int i=ord[p],r=rec[i];if(r!=i)A_[r]+=A_[i];}
    if(o.k)for(int p=0;p<n;p++){int i=ord[p],r=rec[i];if(r==i)continue;f F=o.k*(o.soft?o.soft[i]*sm(.006f,.07f,stp[i]):1)*__builtin_sqrtf(A_[i])/len[i];if(h[r]<h[i])h[i]=(h[i]+F*h[r])/(1+F);}
    if(o.cap)for(int p=0;p<n;p++){int i=ord[p],r=rec[i];f m=h[r]+o.cap[i]*len[i];if(r!=i&&h[i]>m)h[i]=m;}
    if(o.creep){f c=o.creep;for(int y=1;y<w-1;y++)for(int x=1;x<w-1;x++){int i=y*w+x;h[i]+=c*(h[i-1]+h[i+1]+h[i-w]+h[i+w]-4*h[i]);}}
  }return A_;}
static inline void cr(f t,f*o){o[0]=-.5f*t+t*t-.5f*t*t*t;o[1]=1-2.5f*t*t+1.5f*t*t*t;o[2]=.5f*t+2*t*t-1.5f*t*t*t;o[3]=-.5f*t*t+.5f*t*t*t;}
static f cubic(const f*a,int w,f u,f v){u=clamp(u,1,w-2.001f);v=clamp(v,1,w-2.001f);int i=u,j=v;f p[4],q[4],s=0;cr(u-i,p);cr(v-j,q);for(int y=0;y<4;y++){int k=(j+y-1)*w+i-1;s+=q[y]*(p[0]*a[k]+p[1]*a[k+1]+p[2]*a[k+2]+p[3]*a[k+3]);}return s;}
static inline f lin(const f*a,int w,f u,f v){u=clamp(u,0,w-1.001f);v=clamp(v,0,w-1.001f);int i=u,j=v;f x=u-i,g=v-j;int k=j*w+i;return (a[k]*(1-x)+a[k+1]*x)*(1-g)+(a[k+w]*(1-x)+a[k+w+1]*x)*g;}

// ---- landforms ----
static inline f stepf(f v,f s,f a,f b){f q=v/s,k=__builtin_floorf(q);return (k+sm(a,b,q-k))*s;}
static inline void warp(f x,f z,f a,f q,f*o){o[0]=x+a*fbm(x*q+S,z*q,3);o[1]=z+a*fbm(x*q,z*q+S+31,3);}
static f dune(f x,f z,f L,f A,f ang,f q){f c=cosf(ang),n=sinf(ang),u=x*c+z*n,v=-x*n+z*c,w=u/L+1.15f*fbm(v/L*.42f+q,u/L*.2f,3)+q,g=w-__builtin_floorf(w),cr_=.35f+.65f*sm(-.55f,.5f,noise(v/L*.8f+q,__builtin_floorf(w)*3.7f));return A*cr_*(g<.74f?powf(sinf(g/.74f*1.5708f),1.7f):powf(1-sm(.74f,1,g),1.05f));}
static f near_(f x,f z){f s=S,w[2],a,b;
  switch(FORM){
  case HILLS:{warp(x,z,16,.012f,w);a=w[0];b=w[1];f k=hyp(x+8,z+26)/46,r=ridge(a*.0095f+s,b*.0095f-s,3);return 10*fbm(a*.0105f+s,b*.0105f,3)+8*sm(.2f,1,r)*sm(.25f,1,k+.1f)+9*sm(1,.1f,k)*(.55f+.6f*r)+5*sm(.80f,.97f,ridge(a*.013f+s+9,b*.013f,4))-5;}
  case VALLEY:{warp(x,z,14,.014f,w);a=w[0];b=w[1];f d=z*.85f-x*.3f+20*fbm(x*.008f+s,z*.008f,2);return 15*sm(-10,-86,d)+9*sm(30,92,d)+5.5f*fbm(a*.021f+s,b*.021f,4)+6*sm(.6f,.95f,ridge(a*.017f+s,b*.017f,4))*sm(5,-40,d)-2;}
  case CANYON:{warp(x,z,9,.022f,w);a=w[0];b=w[1];f c=22*sinf(b*.021f+s)+11*sinf(b*.049f+s*2),sd=15*powf(mx(0,sinf(b*.034f+s*3)),3),d=__builtin_fabsf(a-c+5*fbm(a*.05f+s,b*.05f,3))-5-sd*.7f-7*sm(.45f,.9f,ridge(a*.021f+s,b*.021f+5,2)),t=clamp(d/(30+12*noise(b*.02f+s,a>c?3:8)),0,1),p=30*(.10f*sm(0,.12f,t)+.34f*sm(.10f,.26f,t)+.22f*sm(.38f,.5f,t)+.34f*sm(.62f,.76f,t));return p-24+2.2f*fbm(a*.025f,b*.025f+s,4)+6*sm(.62f,.86f,fbm(x*.009f+s,z*.009f,3)*.5f+.5f)*sm(.7f,1,t);}
  case MESAS:{warp(x,z,15,.02f,w);a=w[0];b=w[1];f q=.47f+.62f*fbm(a*.0082f+s,b*.0082f,4)+.12f*sm(60,20,hyp(x-22,z+34));return 17*sm(.50f,.55f,q)+10*sm(.66f,.70f,q)+7*sm(.26f,.51f,q)+1.8f*fbm(a*.03f,b*.03f,4)-7;}
  case CLIFFS:{warp(x,z,11,.026f,w);a=w[0];b=w[1];f d=b*.9f+a*.35f+10+15*fbm(a*.017f+s,b*.017f,4)+6*__builtin_fabsf(noise(a*.06f+s,b*.02f));return 25*sm(4,-3.5f,d)+7*sm(34,-4,d)+6*sm(-10,-80,d)+2.6f*fbm(a*.022f,b*.022f+s,4)-9;}
  case DUNES:return dune(x,z,52,10.5f,.35f,s)+dune(x,z,23,2.6f,.8f,s+5)*.8f+3*fbm(x*.011f+s,z*.011f,2)-4;
  case RIVER:{f c=27*sinf(z*.034f+s)+8*sinf(z*.083f+s*1.7f);warp(x,z,5,.04f,w);a=w[0];b=w[1];f d=__builtin_fabsf(a-c),q=9+3*noise(z*.03f,s),h3=14*hash(3,a>c?1:2);return -4.6f*sm(q+4.5f,q-2.5f,d)-sm(q-1,0,d)*(.6f+noise(a*.09f,b*.05f))+2.4f*sm(q+9+h3+5*noise(z*.03f,7),q+22+h3,d)+15*powf(sm(34,104,d),1.3f)*(.6f+.7f*ridge(a*.017f+s,b*.017f,3))+1.3f*fbm(a*.04f,b*.04f,4);}
  case VOLCANO:{f q=x-4,u=z+14,r=hyp(q,u)+1e-4f,ca=q/r,sa=u/r,rr=r*(1+.10f*noise(ca*2+s,sa*2)+.05f*noise(ca*6,sa*6+s)),R0=15,cone=31*expf(-mx(0,rr-R0)/25),bowl=rr<R0?-13*(1-powf(rr/R0,2.4f)):0,br=2.4f*sm(R0+1,R0-1,__builtin_fabsf(rr-R0))*sm(.1f,.8f,noise(ca*1.3f+s,sa*1.3f));return cone+bowl-br*2+1.8f*fbm(x*.03f+s,z*.03f,4)-7;}
  case CRATERS:{f v=4.5f*fbm(x*.011f+s,z*.011f,3)+.5f*fbm(x*.06f,z*.06f+s,3);static const f C[4][4]={{150,26,58,.8f},{64,9,24,.85f},{27,3,9,.7f},{12,1.1f,3.4f,.55f}};for(int c=0;c<4;c++){f cell=C[c][0],lo=C[c][1],hi=C[c][2];int X=fl(x/cell),Z=fl(z/cell);for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int A=X+i,B=Z+j;if(hash(A+17+(int)cell,(int)(B*11+s*23))>C[c][3])continue;f h1=hash((int)(A*7+s*131),B*13+(int)cell),h2=hash(A*3+91,(int)(B*5+s*57+cell)),R=lo+(hi-lo)*h1*h1,d=hyp(x-(A+.1f+.8f*h2)*cell,z-(B+.1f+.8f*h1)*cell)/R;if(d>2.6f)continue;f old=.35f+.65f*hash(A+5,B+71);v+=R*.30f*old*(d<1?-mn(.86f,1-d*d):0)+R*.065f*old*(d<1?sm(.6f,1,d):powf(d,-3.4f)*sm(2.6f,1.8f,d));}}return v;}
  default:warp(x,z,10,.02f,w);a=w[0];b=w[1];return 3*fbm(a*.013f+s,b*.013f,4)-1.6f*sm(.72f,.98f,ridge(a*.012f+s,b*.012f,2))+.35f*fbm(a*.08f,b*.08f,3);}
}
static f at(f x,f z){f r=hyp(x,z),u=(x+FH)/FC,v=(z+FH)/FC,s=S,q=sm(170,620,r),h=cubic(far_,FN,u,v)+near_(x,z)*TALL*(1-.82f*sm(260,900,r));
  if(q>0){f steep=clamp(lin(farS,FN,u,v),0,1),a=x+14*noise(x*.02f,z*.02f+s),b=z+14*noise(x*.02f+s,z*.02f);h+=q*(5+30*steep)*(ridge(a*.0125f+s,b*.0125f,4)-.45f)*mn(1.3f,TALL)+q*steep*9*noise(a*.05f,b*.05f+s);}return h+.16f*fbm(x*.19f+s,z*.19f,3);}

// ---- the far land ----
static f rise_[RN],cap_[RN],tmp[RN];
static f nth(const f*a,int n,int k){memcpy(tmp,a,n*4);int l=0,r=n-1;while(l<r){f p=tmp[k];int i=l,j=r;while(i<=j){while(tmp[i]<p)i++;while(tmp[j]>p)j--;if(i<=j){f t=tmp[i];tmp[i]=tmp[j];tmp[j]=t;i++;j--;}}if(j<k)l=i;if(k<i)r=j;}return tmp[k];}
EX(farland) void farland(void){f s=S,w[2];int n=RN;
  for(int j=0;j<FN;j++)for(int i=0;i<FN;i++){f x=i*FC-FH,z=j*FC-FH,r=hyp(x,z),e=sm(0,14,im(im(i,j),im(FN-1-i,FN-1-j)));int k=j*FN+i;warp(x,z,170,.0016f,w);f m=.5f+.6f*fbm(w[0]*.0017f+s,w[1]*.0017f,4);rise_[k]=(mix(Flow[FORM]*.30f,.18f+sm(.25f,.85f,m),sm(170,900,r+220*noise(x*.0035f+s,z*.0035f)))+(FORM==VOLCANO?1.5f*expf(-hyp(x+620,z+900)/210):0))*(.25f+.75f*e);far_[k]=2.5f*fbm(x*.006f+s,z*.006f,5)+1.5f*hash((int)(i+s*77),j);}
  rivers(far_,FN,FC,(RO){.steps=64,.k=.055f,.rise=rise_,.creep=.035f});f hi=nth(far_,n,(int)(n*.995f)),c0=0;for(int y=-4;y<=4;y++)for(int x=-4;x<=4;x++)c0+=far_[(160+y)*FN+160+x]/81;f sc=Ffar[FORM]*TALL/mx(1,hi-c0)*1.25f;for(int i=0;i<n;i++)far_[i]=(far_[i]-c0)*sc;
  for(int j=0;j<FN;j++)for(int i=0;i<FN;i++)cap_[j*FN+i]=.56f+.30f*noise(i*.045f+s,j*.045f)+.20f*noise(i*.16f,j*.16f+s);rivers(far_,FN,FC,(RO){.steps=3,.cap=cap_,.creep=.02f});rivers(far_,FN,FC,(RO){.steps=7,.k=.012f,.cap=cap_,.creep=.05f});
  for(int j=0;j<FN;j++)for(int i=0;i<FN;i++){int k=j*FN+i;f r=hyp(i*FC-FH,j*FC-FH);if(FORM==MESAS)far_[k]=mix(far_[k],stepf(far_[k]+9*fbm(i*.09f,j*.09f+s,3),62*TALL,.30f,.62f),sm(200,420,r));far_[k]*=sm(70,420,r)*.9f+.1f;}
  memset(farS,0,sizeof farS);for(int j=1;j<FN-1;j++)for(int i=1;i<FN-1;i++){int k=j*FN+i;farS[k]=hyp(far_[k+1]-far_[k-1],far_[k+FN]-far_[k-FN])/(2*FC);}}

// ---- pictures: A = slope x z, shade, kind   B = depth, loose, burn, cover   C = scree, dry, bed, rock ----
static inline u8 b8(f v){return (u8)clamp(v,0,255);}
static inline void picB(u8*B,f rock,f thin){f r=sm(.30f,.55f,rock),t=(1-r)*thin*st0*.5f;B[0]=b8(__builtin_sqrtf(t*.0625f)*255);B[1]=B[2]=0;B[3]=b8(GRASS*(1-sm(.1f,.6f,r))*(1-sm(.45f,.95f,thin)*.85f)*255);}
static inline f shade(f c1,f c2){return clamp(1-(c1>0?c1*.55f:c1*.12f)-(c2>0?c2*.17f:c2*.02f),.22f,1.1f);}

// ---- the whole land, rows a..b ----
#define MR 48
static f mh[(MR+2)*(MN+2)]; static u8 mA[MR*MN*4],mB[MR*MN*4],mC[MR*MN*4]; static f mo[MR*MN];
EX(midH) f*midH(void){return mo;} EX(midA) u8*midA(void){return mA;} EX(midB) u8*midB(void){return mB;} EX(midC) u8*midC(void){return mC;}
EX(mid) void mid(int a,int n){const int w=MN+2;f s=S;
  for(int j=0;j<n+2;j++){f z=(a+j-1)*MC-MH;for(int i=0;i<w;i++)mh[j*w+i]=at((i-1)*MC-MH,z);}
  for(int j=0;j<n;j++)for(int i=0;i<MN;i++){int k=(j+1)*w+i+1,o=j*MN+i;f x=i*MC-MH,z=(a+j)*MC-MH,h=mh[k],nx=(mh[k-1]-mh[k+1])/(2*MC),nz=(mh[k-w]-mh[k+w])/(2*MC),sl=hyp(nx,nz),l=127/__builtin_sqrtf(1+sl*sl),n1=fbm(x*.035f+s,z*.035f,4);mo[o]=h;
    f c=(mh[k-1]+mh[k+1]+mh[k-w]+mh[k+w])*.25f-h;u8*A=mA+o*4,*C=mC+o*4;A[0]=127.5f+nx*l;A[1]=127.5f+nz*l;A[2]=shade(c,0)*231;A[3]=76;
    f rock=FORM==DUNES?0:sm(Gc-.10f,Gc+.32f,sl+.20f*noise(x*.05f,z*.05f)+.05f*noise(x*.17f,z*.17f)),cv=-c*2;C[0]=b8(clamp(sm(Gs,Gs+.35f,sl+.18f*n1)+.35f*sm(.25f,.6f,sl+.12f*n1)*(1-rock)*sm(Gc-.35f,Gc,sl),0,1)*255);C[1]=b8(sm(-.12f,.42f,n1+.22f*noise(x*.1f,z*.1f)+.3f*sm(.05f,.8f,cv)+Ga)*255);C[2]=FORM==RIVER?b8(sm(-1.4f,-3.4f,near_(x,z))*sm(900,400,hyp(x,z))*255):0;C[3]=b8(rock*255);picB(mB+o*4,rock,0);}}

// ---- one block of near land ----
static f L[W*W],soft[W*W],h[NN],W0[NN],E[NN],silt[NN],full[NN],slope[NN],curv[NN],rock[NN],B1[NN],tb[NN],ph[PW*PW],rocks[190*3]; static u8 bA[NN*4],bB[NN*4],bC[NN*4],thin[NN]; static f Fl[W*W];
EX(blkH) f*blkH(void){return h;} EX(blkA) u8*blkA(void){return bA;} EX(blkB) u8*blkB(void){return bB;} EX(blkC) u8*blkC(void){return bC;} EX(blkT) u8*blkT(void){return thin;} EX(blkR) f*blkR(void){return rocks;}
static void blur(f*a,int r){f w=1.f/(2*r+1);for(int j=0;j<N;j++){f*o=a+j*N,*t=tb+j*N,s=0;for(int k=-r;k<=r;k++)s+=o[iM(0,im(N-1,k))];for(int i=0;i<N;i++){t[i]=s*w;s+=o[im(N-1,i+r+1)]-o[iM(0,i-r)];}}
  static f c[N];memset(c,0,sizeof c);for(int k=-r;k<=r;k++){f*o=tb+iM(0,im(N-1,k))*N;for(int i=0;i<N;i++)c[i]+=o[i];}for(int j=0;j<N;j++){f*o=a+j*N,*p=tb+im(N-1,j+r+1)*N,*q=tb+iM(0,j-r)*N;for(int i=0;i<N;i++){o[i]=c[i]*w;c[i]+=p[i]-q[i];}}}
static void drops(int count,f s,f hard){uint32_t sd=(uint32_t)(int)(s*1e5f);if(!sd)sd=7;
#define RND (sd^=sd<<13,sd^=sd>>17,sd^=sd<<5,sd*2.3283064e-10f)
  for(int q=0;q<count;q++){f u=4+RND*(N-9),v=4+RND*(N-9),dx=0,dz=0,sp=.2f,wt=1,sed=0;if(u>N-5.01f||v>N-5.01f)continue;
    for(int k=0;k<64;k++){int i=u,j=v,c=j*N+i;f a_=u-i,g=v-j,a=h[c],b=h[c+1],d=h[c+N],e=h[c+N+1],gx=(b-a)*(1-g)+(e-d)*g,gz=(d-a)*(1-a_)+(e-b)*a_,y=(a*(1-a_)+b*a_)*(1-g)+(d*(1-a_)+e*a_)*g;dx=dx*.25f-gx*.75f;dz=dz*.25f-gz*.75f;f l=hyp(dx,dz);if(l<1e-6f)break;dx/=l;dz/=l;u+=dx;v+=dz;if(u<3||v<3||u>N-5||v>N-5)break;
      int I=u,J=v,C=J*N+I;f x=u-I,t=v-J,dh=(h[C]*(1-x)+h[C+1]*x)*(1-t)+(h[C+N]*(1-x)+h[C+N+1]*x)*t-y,cap=mx(-dh,.0015f)*sp*wt*3.4f;
      if(sed>cap||dh>0){f m=dh>0?mn(dh,sed):(sed-cap)*.22f;sed-=m;h[c]+=m*(1-a_)*(1-g);h[c+1]+=m*a_*(1-g);h[c+N]+=m*(1-a_)*g;h[c+N+1]+=m*a_*g;silt[c]+=m;}
      else{f m=mn((cap-sed)*.3f,-dh)*(dh<-CELL*1.1f?1-hard*.75f:1),m1=m*.125f,m2=m*.0625f;f*p=h+c;p[0]-=m*.25f;p[-1]-=m1;p[1]-=m1;p[-N]-=m1;p[N]-=m1;p[-N-1]-=m2;p[-N+1]-=m2;p[N-1]-=m2;p[N+1]-=m2;sed+=m;silt[c]=mx(0,silt[c]-m);}
      sp=__builtin_sqrtf(mx(0,sp*sp*.8f-dh*3));wt*=.982f;}}}
static void mend(void){for(int t=0;t<4;t++)for(int j=1;j<N-1;j++)for(int i=1;i<N-1;i++){f*p=h+j*N+i,lo=p[-1],hi=p[-1];const int D[7]={1,-N,N,-N-1,-N+1,N-1,N+1};for(int d=0;d<7;d++){f v=p[D[d]];lo=mn(lo,v);hi=mx(hi,v);}if(*p<lo+.01f)*p=lo+(hi-lo)*.3f;else if(*p>hi-.01f)*p=hi-(hi-lo)*.3f;}}
static void calm(void){f*m=full;memcpy(m,h,sizeof h);blur(m,2);for(int j=3;j<N-3;j++)for(int i=3;i<N-3;i++){int k=j*N+i;f sl=hyp(m[k+2]-m[k-2],m[k+2*N]-m[k-2*N])/(4*CELL),lim=.035f+.22f*sl*sl+2*sm(.7f,1.1f,sl);h[k]=m[k]+clamp(h[k]-m[k],-lim,lim);}}
static void slide(f tan_,int times){const int D[4]={1,N,N+1,N-1};f lm[4]={tan_*CELL,tan_*CELL,tan_*CELL*1.414f,tan_*CELL*1.414f};for(int t=0;t<times;t++)for(int j=1;j<N-1;j++)for(int i=1;i<N-1;i++){int k=j*N+i;for(int d=0;d<4;d++){f v=h[k]-h[k+D[d]],a=__builtin_fabsf(v);if(a>lm[d]){f m=(a-lm[d])*(v>0?.25f:-.25f);h[k]-=m;h[k+D[d]]+=m;}}}}
EX(block) int block(int bx,int bz){f s=S,X0=bx*160.f,Z0=bz*160.f,o0=(LH-HALF)/LC;int wet=WEAR>0,sand=FORM==DUNES;f hard=Fband[FORM]>0?.92f:.6f;
  for(int j=0;j<W;j++)for(int i=0;i<W;i++)L[j*W+i]=at(X0+i*LC-LH,Z0+j*LC-LH);
  lap(1);
  // the plain ground at 31 cm along the border; inside, the 62 cm grid is enough
  for(int j=0;j<N;j++)for(int i=0;i<N;i++){int k=j*N+i;E[k]=sm(2,52,im(im(i,j),im(N-1-i,N-1-j)));}
  for(int j=0;j<PW;j++)for(int i=0;i<PW;i++){int a=i-P,b=j-P,q=im(im(a,b),im(N-1-a,N-1-b));ph[j*PW+i]=q<9?at(X0+a*CELL-HALF,Z0+b*CELL-HALF):0;}
  for(int j=0;j<N;j++)for(int i=0;i<N;i++){int k=j*N+i;W0[k]=E[k]<1?cubic(L,W,o0+i*.5f,o0+j*.5f):0;int q=im(im(i,j),im(N-1-i,N-1-j));if(q<9)W0[k]=mix(ph[(j+P)*PW+i+P],W0[k],sm(3,8,q));}
  lap(2);
  if(wet){for(int j=0;j<W;j++)for(int i=0;i<W;i++)soft[j*W+i]=.55f+.9f*sm(-.4f,.5f,fbm((i+X0/LC)*.03f+s,(j+Z0/LC)*.03f,3));memcpy(Fl,rivers(L,W,LC,(RO){.steps=14,.k=.0052f*WEAR,.soft=soft,.creep=.035f*WEAR,.fill=5,.silt=.16f}),sizeof Fl);}
  lap(3);
  for(int j=0;j<N;j++)for(int i=0;i<N;i++)h[j*N+i]=cubic(L,W,o0+i*.5f,o0+j*.5f);
  if(Fband[FORM]>0){f B=Fband[FORM]*.5f;for(int j=1;j<N-1;j++)for(int i=1;i<N-1;i++){int k=j*N+i;f sl=hyp(h[k+1]-h[k-1],h[k+N]-h[k-N])/(2*CELL);if(sl<.35f)continue;f b=1.1f*fbm((X0+i*CELL-HALF)*.02f+s,(Z0+j*CELL-HALF)*.02f,3);h[k]=mix(h[k],stepf(h[k]+b,B,.30f,.66f)-b,.72f*sm(.35f,.95f,sl));}}
  lap(4);
  memset(silt,0,sizeof silt);if(wet){drops((int)((PHONE?26000:42000)*WEAR),s+bx*7.31f+bz*3.77f,hard);lap(5);mend();lap(6);memcpy(full,h,sizeof h);drain(full,N);for(int k=0;k<NN;k++){f d=full[k]-h[k];if(d>0)h[k]+=d*.92f*sm(1.1f,.35f,d);}lap(7);calm();calm();lap(8);}if(sand)slide(.62f,6);else slide(FORM==CRATERS?.9f:2.6f,3);
  for(int k=0;k<NN;k++)h[k]=E[k]>=1?h[k]:mix(W0[k],h[k],E[k]);
  for(int j=0;j<N;j++)memcpy(ph+(j+P)*PW+P,h+j*N,N*4);
  lap(9);
  // slope, hollows and bare rock; broad noise is read off every fourth point
  #define Q 131
  static f n1q[Q*Q],nrq[Q*Q],wxq[Q*Q],wzq[Q*Q],n2q[Q*Q];for(int j=0;j<Q;j++)for(int i=0;i<Q;i++){f x=X0+(i*4)*CELL-HALF,z=Z0+(j*4)*CELL-HALF;int k=j*Q+i;n1q[k]=fbm(x*.035f+s,z*.035f,4);n2q[k]=fbm(x*.11f,z*.11f+s,2);if(wet){wxq[k]=3.2f*noise(x*.17f+s,z*.17f)+1.4f*noise(x*.5f,z*.5f+s);wzq[k]=3.2f*noise(x*.17f+40,z*.17f+s)+1.4f*noise(x*.5f+9,z*.5f);}}
  for(int j=0;j<N;j++)for(int i=0;i<N;i++){int k=j*N+i,p=(j+P)*PW+i+P;slope[k]=hyp(ph[p+2]-ph[p-2],ph[p+2*PW]-ph[p-2*PW])/(4*CELL);curv[k]=h[k]-(ph[p-7]+ph[p+7]+ph[p-7*PW]+ph[p+7*PW])*.25f;rock[k]=sand||slope[k]<Gc-.25f?0:sm(Gc,Gc+.42f,slope[k]+.16f*fbm((X0/CELL+i)*.07f+s,(Z0/CELL+j)*.07f,3));}
  lap(10);
  memcpy(B1,rock,sizeof B1);blur(B1,10);blur(B1,10);
  for(int j=0;j<N;j++)for(int i=0;i<N;i++){int k=j*N+i,p=(j+P)*PW+i+P;u8*A=bA+k*4,*C=bC+k*4;f u=i*.25f,v=j*.25f,n1=lin(n1q,Q,u,v),n2=lin(n2q,Q,u,v),sl=slope[k],cv=curv[k],rk=rock[k],y=h[k],hollow=sm(.05f,.55f,-cv),fw=0;
    if(wet){f a=lin(Fl,W,o0+i*.5f+lin(wxq,Q,u,v),o0+j*.5f+lin(wzq,Q,u,v))*E[k];f t=log10f(a+1)+.4f*n2;if(t>2.3f)fw=sm(2.3f,3.5f,t)*sm(1.1f,.5f,sl)*sm(.03f,.10f,sl+.03f*n1)*Gst;fw+=sm(.05f,.5f,silt[k]*E[k])*.8f*Gst;}if(FORM==RIVER){static f nq[Q*Q];if(!k)for(int b=0;b<Q;b++)for(int a=0;a<Q;a++)nq[b*Q+a]=near_(X0+a*4*CELL-HALF,Z0+b*4*CELL-HALF);fw+=sm(-1.4f,-3.4f,lin(nq,Q,u,v));}
    C[0]=b8(clamp(sm(.05f,.34f,B1[k])*sm(.12f,.5f,sl+.2f*n2)*(1-rk)*1.5f+sm(Gs,Gs+.35f,sl+.18f*n1),0,1)*255);C[1]=b8(sm(-.12f,.42f,n1+.55f*sm(.05f,.8f,cv)-.7f*hollow+.22f*n2+Ga)*255);C[2]=b8(clamp(fw,0,1)*255);C[3]=b8(rk*255);f th=clamp(sm(.35f,1.3f,cv)*sm(.12f,.5f,sl)*.8f+.5f*sm(.42f,.7f,n1+.3f*n2)*Go,0,1);thin[k]=b8(th*255);picB(bB+k*4,C[3]/255.f,thin[k]/255.f);
    f nx=(ph[p-1]-ph[p+1])/(2*CELL),nz=(ph[p-PW]-ph[p+PW])/(2*CELL),l=127/__builtin_sqrtf(1+nx*nx+nz*nz),c1=(ph[p-3]+ph[p+3]+ph[p-3*PW]+ph[p+3*PW])*.25f-y,c2=(ph[p-8]+ph[p+8]+ph[p-8*PW]+ph[p+8*PW])*.25f-y;A[0]=127.5f+nx*l;A[1]=127.5f+nz*l;A[2]=shade(c1,c2)*231;A[3]=76;}
  lap(11);
  int q=0,want=PHONE?110:190,h1=(int)(s*91)+bx*131,h2=(int)(s*53)+bz*177;for(int t=0;t<6000&&q<want;t++){int i=8+(int)(hash(t,h1)*(N-16)),j=8+(int)(hash(t+7777,h2)*(N-16)),k=j*N+i;f p=bC[k*4]/255.f*.75f*sm(.04f,.3f,B1[k])+bC[k*4+2]/255.f*.28f+Gn*.05f;if(rock[k]>.5f||slope[k]>.9f||hash(t+99,j)>p)continue;f v=hash(t+5,i),r=v>.93f?1+.9f*hash(t,9):v>.72f?.4f+.5f*hash(t,11):.12f+.24f*hash(t,13);rocks[q*3]=X0+i*CELL-HALF;rocks[q*3+1]=Z0+j*CELL-HALF;rocks[q*3+2]=r;q++;}
  return q;}
