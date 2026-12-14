#include <cmath>
#include <cstdio>
#include <algorithm>
#include <cstdlib>
using namespace std;
#ifndef SIZE_PX
#define SIZE_PX 1080
#endif
constexpr int N=SIZE_PX;
constexpr float pi=3.14159265f,S=N/4.44f;
struct C{float r,g,b; C operator+(C a)const{return{r+a.r,g+a.g,b+a.b};} C operator*(float a)const{return{a*r,a*g,a*b};}};
C rgb[N*N];float Z[N*N];unsigned char logo[160][512][4],frame[N*N*3];
int grade=0;
bool coreOnly=false,bronze=false;
float t,s,c,ca,sa,dy,P;
C white={1,1,1},aqua={.15,.85,1},blue={.01,.24,1};
// Metal, edge inlay, helix and glass absorption for each invitation tier.
struct Finish { C metal, edge, light, glass; };
const Finish finishes[]={
 {{1,.534,.289},{1,.79,.42},{1,.683,.207},{1,.266,.015}},
 {{.85,.91,1},{.73,.95,1},{.7,.94,1},{.17,.47,.83}},
 {{1,.752,.19},{1,.94,.55},{1,.91,.34},{.97,.48,.009}},
 {{.78,.89,.96},{.15,1,.83},{.09,1,.76},{.008,.58,.42}},
 {{.45,.77,1},{.65,.98,1},{.36,.92,1},{.012,.26,1}},
 {{.42,.20,.62},{1,.66,.17},{1,.48,1},{.55,.025,.89}},
 {{.125,.175,.29},{.05,.56,1},{.10,.81,1},{.008,.16,1}}
};
float sq(float a){return a*a;}
float bell(float a){return expf(-a*a);}
float sat(float a){return min(1.f,max(0.f,a));}
void dot3(float x,float y,float z,float r,C col,bool add){
 float v=y*c+z*s,d=z*c-y*s;
 float X=N*.5f+S*(x*ca-v*sa),Y=N*.5f+S*(v*ca+x*sa+dy);
 r*=S;
 for(int j=Y-r;j<=Y+r;j++)for(int i=X-r;i<=X+r;i++){
 if(i<0||i>=N||j<0||j>=N)continue;
 float q=(sq(i-X)+sq(j-Y))/sq(r);if(q>=1)continue;
 int k=j*N+i;float l=sqrtf(1-q);
 if(d+r/S*l<Z[k])continue;
 if(add)rgb[k]=rgb[k]+col*sq(sq(1-q));
 else{rgb[k]=col*(.48+.65*l)+white*(.45*sq(sq(l)));Z[k]=d+r/S*l;}
 }}
float metal(float u,float y){
 float a=u-.08*sin(t),b=u-.25*cos(t);
 return .17+.56*bell((a+.52)*2.7)+.32*bell((u-.5)*2)+.55*bell((a+.72)*15)+.47*bell((b-.24)*6)+.43*bell((u-.88)*20)-.19*bell((a+.22)*9)+.009*sin(y*450)+.008*sin(y*396);
}
void draw(int f){
 const int period=coreOnly?48:180;
 const float spin=2*pi*(f%period)/period;
 t=coreOnly?0.f:spin; s=.436+.025*sin(t);c=sqrt(1-s*s);ca=cos(.49+.021*cos(t));sa=sin(.49+.021*cos(t));dy=.07*sin(t);P=.5+.5*sin(t*2);
 for(int j=0;j<N;j++)for(int i=0;i<N;i++){
 int k=j*N+i;float X=(i-N*.5f)/S,Y=(j-N*.5f)/S-dy,x=X*ca+Y*sa,v=Y*ca-X*sa;
 float q=x*x+v*v;
 Z[k]=-8;rgb[k]=C{.012,.039,.098}+C{.014,.115,.289}*expf(-q*.69)+blue*(.13*expf(-sq(x)*1.85-sq(v)*.56));
 if(abs(x)>1.34||abs(v)>2.17)continue;
 auto solid=[&](float a,float b,float r,int m){
 if(abs(x)>r)return;
 float z=sqrtf(r*r-x*x),y=(v-z*s)/c;bool top=y<a;
 if(top){z=(v-a*c)/s;y=a;if(z*z+x*x>r*r)return;}
 if(top && (m==6 || (grade>=3 && m==2)) && z*z+x*x<.89f)return;
 if(y>b)return;
 float d=z*c-y*s;if(d<=Z[k])return;Z[k]=d;
 float u=x/r,h=sqrtf(x*x+z*z)/r;
 float br=metal(u,y);
 if(top)br=.57+.27*bell(3*x+1)+.23*bell(5*z)+.22*bell(35*(h-.99))+.009*sin(420*h);
 else br+=.25*bell((y-a)*160)-.13*bell((y-b)*90);
 C color=C{.91,.956,1}*br;
 if(bronze){
   float brushed=.015*sinf(580*y+2*sinf(70*u))+.012*cosf(y*1030);
   color=C{1,.534,.289}*(br+brushed)+C{.35,.49,.52}*sq(sat((br-.72)*1.45));
   if(y>1.385&&y<1.41&&!top)color=C{1,.79,.42}*(.7f+.37f*br);
 }
 if(grade>0){
   const auto &mtr=finishes[grade];
   float angle=asinf(u), v=abs(y);
   float facet=fabsf(remainderf(angle*7.0f+((v-1.3f)*5),1.f)-.05f);
   float shine=bell((br-1.04f)*5)*.45f + .32f*bell((u+.61)*30);
   float grain=.012f*sinf(890*y+3*cosf(u*27));
   color=mtr.metal*(br+grain)+white*(shine*.65);
   if(grade==4)color=color*(.64+facet*.85)+C{.45,.54,1}*(bell((facet-.42)*14)*.37);
   if(grade>=5)color=color+white*(shine*.41)+mtr.edge*(.11*bell((u-.52)*12));
   if(!top && m==0 && v>=1.30 && v<=1.53){
     float groove=fabsf(v-1.414f);
     if(grade==1 && groove<.012)color=mtr.edge*(br*.6);
     if(grade==2 && groove<.044)color=C{.25,.105,.023}*(.8+br)+mtr.edge*bell(groove*98);
     if(grade==3 && groove<.043)color=C{.034,.14,.18}+mtr.edge*(.55*bell(groove*65)+.4*bell((groove-.031)*191));
     if(grade==4 && groove<.018)color=mtr.edge*(1.1+.4*br);
     if(grade>=5 && (groove>.075 || fabsf(groove-.058)<.009))color=mtr.edge*(.55+br);
     if(grade>=5 && groove<.05){
       float d=fabsf(remainderf(angle*5.5f,1.f));
       if(fabsf(d-.4+groove*8)<.065f)color=mtr.edge*(.73+br*.34);
     }
   }
   if(grade>=5 && m==3)color=mtr.edge*(.34+.45*br);
 }
 if(m==1)color=C{.091,.117,.18}*(.2+br);
 if(m==2)color=aqua*(.63+.28*P)+white*(.32*br);
 if(m==3)color=color*(.67+.11*sin(asinf(u)*156)+.1*sin(y*240));
 if(m==1&&top&&y>1.03&&y<1.05){color=C{.016,.105,.24}+blue*(.7*bell(h*1.6)+.27*bell((h-.64)*30))+aqua*(.64*bell((h-.79)*80)+.39*bell((h-.52)*78)+.55*bell(h*2));}
 if(grade>0&&m==0&&top)color=finishes[grade].edge*(br*.95);
 if(m==4&&top){
 color=C{.055,.077,.126}*(.74+br*.63);
 if(grade>0 && h>.89)color=color+finishes[grade].edge*(.86*bell((h-.95)*80));
 int l=(x+.656)*390,w=(z+.205)*390;
 if(l>=0&&l<512&&w>=0&&w<160){auto p=logo[w][l];float alpha=p[3]/255.f;color=color*(1-alpha)+C{p[0]/255.f,p[1]/255.f,p[2]/255.f}*alpha;}
 }
 if(m==6){
   float phase=asinf(u)*(grade==6?6:4), facet=abs(remainderf(phase,1.f));
   color=finishes[grade].metal*(br*(.55f+facet*1.62f))+white*(.4*bell((facet-.38)*21));
   if(top||facet>.468f)color=finishes[grade].edge*(.54f+br*.5f);
   if(grade==6&&facet<.25)color=blue*(.33+br*.52);
 }
 if(m==5)color=blue*(.24+.42*br);
 rgb[k]=color;};
 if(abs(x)<.912){
 float z=-sqrtf(.912*.912-x*x),y=(v-z*s)/c;
 if(abs(y)<1.18){rgb[k]=(bronze&&!grade?C{.21,.044,.009}:C{.012,.09,.25})+blue*(.25+.3*sq(x)+.16*cosf(14*x)+.19*P)+aqua*(.23*bell(x*3));Z[k]=z*c-y*s;}
 }
 for(int side:{-1,1}){
 auto ring=[&](float a,float b,float r,int m){if(side>0)solid(a,b,r,m);else solid(-b,-a,r,m);};
 ring(1.04,1.32,.962,1);ring(1.045,1.062,.969,2);ring(1.078,1.126,.98,0);ring(1.14,1.19,.993,1);ring(1.19,1.28,1,3);
 ring(1.28,1.301,.997,1);ring(1.30,1.53,1.045,0);
 for(int p=0;p<12;p++)ring(1.53+p*.008,1.538+p*.008,1.045-p*.008,0);
 if(grade>=2){
   float radius=1.035+.039*(grade-2);
   ring(1.185,1.26,radius,6);
   ring(1.26,1.283,radius-.008,2);
   if(grade>=3){
     ring(.982,1.016,radius-.03,6);
     ring(1.016,1.036,radius-.035,2);
   }
   if(grade>=4)ring(1.49,1.558,radius-.03,6);
   if(grade>=5)ring(.82,.874,radius+.018,6);
   if(grade==6){ring(.758,.78,1.272,2);ring(1.56,1.581,1.19,2);}
 }
 ring(1.626,1.64,.94,1);ring(1.64,1.668,.914,0);ring(1.668,1.686,.855,4);
 }
 }
 for(int i=0;i<170;i++){
 float a=i*2.39996+spin*((i%3)-1),y=fmodf(i*.717+(1+i%3)*(f%period)/float(period),1.f)*2.18-1.09;
 float r=.22+.55*fmodf(i*.9381,1.f);
 dot3(r*cos(a),y,r*sin(a),.008+.011*sq(sin(i*45.f+spin)),aqua*(.6+.55*sq(sin(spin*2+i))),true);
 }
 for(int side:{-1,1})for(int i=0;i<=620;i++){
 float y=i/280.f-1.107,a=y*4.46+spin;
 float x=.46*side*cosf(a),z=.46*side*sinf(a);
 dot3(x,y,z,.039,aqua*(.9+.55*z),false);
 dot3(x*1.15,y,z*1.15,.009,white,false);
 if(i%5==0)dot3(x,y,z,.16,C{0,.066,.108},true);
 if(i%25==0)dot3(x,y,z,.022,white,false);
 }
 dot3(0,0,0,.265+.036*P,aqua,false);
 dot3(0,0,.32,.86,blue*(.4+.25*P),true);
 dot3(0,0,.34,.55,aqua*(.72+.38*P),true);
 dot3(0,0,.35,.29,white*1.4,true);
 for(int j=0;j<N;j++)for(int i=0;i<N;i++){
 int k=j*N+i;float X=(i-N*.5f)/S,Y=(j-N*.5f)/S-dy,x=X*ca+Y*sa,v=Y*ca-X*sa;
 if(abs(x)<.93){
 float z=sqrtf(.93*.93-x*x),y=(v-z*s)/c;
 if(abs(y)<1.06&&z*c-y*s>=Z[k]-.005){
 float R=bell((x+.747)*22)*.47+bell((x-.72)*18)*.19+.19*bell((x+.60+.03*sin(t))*13)+.34*bell((abs(x)-.904)*65);
 rgb[k]=rgb[k]+C{.73,.94,1}*R+blue*(.35*sq(x)) +aqua*(.45*bell((abs(y)-1.03)*11));
 }}
 // Polished side shields with a stepped silhouette and luminous inlays.
 if(grade>=3){
   float d=abs(x),q=abs(v-.17),outer=.985+.058*(grade-3);
   float length=grade==4?.76:grade==5?.96:1.09;
   float span=(outer-.862)*sat((length-q)*3.0);
   if(q<length&&d>.89&&d<.89+span){
     float f=(d-.89)/span;
     rgb[k]=finishes[grade].metal*(.26+1.16*bell((f-.36)*4)+.31*bell((f-.97)*25));
     if(grade>=4&&abs(f-.67)<.055)rgb[k]=aqua*1.25;
     if(grade>=5&&abs(f-.17)<.08)rgb[k]=finishes[grade].edge;
   }
 }
 // Side rails and bevelled latches
 for(float off:{-.762f,.762f}){
 float u=x-off,z=.57-(off>0?1:-1)*u*1.12,y=(v-z*s)/c;
 if(abs(u)<.063&&abs(y)<1.35&&z*c-y*s>Z[k]){
 rgb[k]=C{.59,.69,.84}*(.26+.54*bell(u*45)+.64*bell((u+.05)*152)-.22*bell((u-.044)*155));
 if(grade>0)rgb[k]=rgb[k]*.48+finishes[grade].metal*(.35+.48*bell(u*47));
 if(abs(u)<.013&&abs(y)<.74)rgb[k]=aqua*(.4+.4*P);
 }}
 for(float sign:{-1.f,1.f}){
 float u=x+.28,z=1.044+.28*u,y=(v-z*s)/c*sign;
 float wid=.13+.06*sat((y-.95)*5);
 if(y>.872&&y<1.48&&abs(u)<wid-.047*sat((.936-y)*16)){
 float b=abs(u)/wid;
 rgb[k]=C{.42,.49,.61}*(.44+.67*bell((b-.9)*14)+.32*bell((y-1.42)*26));
 if(grade>=4)rgb[k]=finishes[grade].edge*(.4+.73*bell((b-.85)*11));
 if(b<.68&&y>.958&&y<1.41)rgb[k]=C{.04,.055,.085}*(1+b);
 if(b<.41&&y>1.035&&y<1.27)rgb[k]=C{.14,.55,.64}*(.79+.3*P);
 if(b<.33&&y>1.06&&y<1.245)rgb[k]=C{.48,1,1}*(.81+.38*P);
 }
 if(abs(u)<.45&&abs(y-1.15)<.3)rgb[k]=rgb[k]+aqua*(.35*bell(u*8)*bell((y-1.15)*8)*(.5+P));
 }
 C a=rgb[k];frame[3*k]=255*sat(a.r);frame[3*k+1]=255*sat(a.g);frame[3*k+2]=255*sat(a.b);
 }
 fwrite(frame,1,sizeof frame,stdout);
}
int main(int argc,char**argv){
 coreOnly=argc>2;
 bronze=argc>3;
 if(bronze){
   grade=atoi(argv[3]); if(grade<0||grade>6)return 2;
   aqua=finishes[grade].light;blue=finishes[grade].glass;
 }
 fread(logo,1,sizeof logo,fopen("logo.bin","rb"));for(int f=0;f<atoi(argv[1]);f++)draw(f);
}
