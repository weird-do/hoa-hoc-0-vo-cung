(function () {
  var HEAD = "#version 300 es\nprecision highp float;precision highp sampler3D;";
  var NOISE = "uniform sampler3D N;float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}" +
    "float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(N,(i+f+.5)/32.,0.).r;}" +
    "const mat3 M3=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);" +
    "float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=M3*p*2.03;a*=.5;}return s;}" +
    "float fb3(vec3 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*ns(p);p=M3*p*2.03;a*=.5;}return s/.875;}" +
    "float ridge(vec3 x){return 1.-abs(2.*ns(x)-1.);}";
  var QUAD = HEAD + "in vec2 q;out vec2 uv;void main(){uv=q*.5+.5;gl_Position=vec4(q,0.,1.);}";
  var SWIRL = "float swirl(float r,float t){return 2.6*pow(max(r,.35),-1.35)*max(t-2.,0.)+1.5*log(max(r,.35));}";
  var RAY = "in vec2 uv;out vec4 o;uniform float T,k,asp,tn;uniform vec3 ro,ax,ay,az;vec3 ray(){vec2 p=(uv*2.-1.)*vec2(asp,1.)*tn;return normalize(ax*p.x+ay*p.y+az);}" +
    "float grain(){return h1(vec3(gl_FragCoord.xy,floor(T*60.)));}" +
    "vec2 ball(vec3 rd,float R){float b=dot(ro,rd),c=dot(ro,ro)-R*R,d=b*b-c;if(d<0.)return vec2(1.,0.);d=sqrt(d);return vec2(max(-b-d,0.),-b+d);}";

  var FIRE = HEAD + NOISE + RAY + "uniform float s;" +
    "vec3 heat(float x){return x<.3?mix(vec3(.10,.015,.20),vec3(.62,.07,.42),x/.3):x<.62?mix(vec3(.62,.07,.42),vec3(1.,.40,.12),(x-.3)/.32):mix(vec3(1.,.40,.12),vec3(1.,.95,.80),min((x-.62)/.38,1.));}" +
    "void main(){vec3 rd=ray(),col=vec3(0.);float R=6.1*(1.-exp(-1.55*s))+.04;vec2 h=ball(rd,R*1.2);if(h.y>h.x){float n=26.,st=(h.y-h.x)/n,z=h.x+st*grain(),tr=1.;" +
    "for(float i=0.;i<n;i++){vec3 q=(ro+rd*z)/R;float e=length(q);vec3 d=q/max(e,.001);vec3 w=q*1.7+d*(1.2-s*1.5)+vec3(3.,1.,7.);float a=fb3(w),b=fb3(w*2.7+a*2.4);" +
    "float v=smoothstep(.0,.62,1.02-e+(a-.5)*1.9+(b-.5)*.8);float x=(1.18-e*.95)+(b-.5)*1.5-s*.52;float m=v*st/R;col+=tr*heat(clamp(x,0.,1.))*(.25+1.5*clamp(x,0.,1.)*clamp(x,0.,1.))*m*mix(3.6,2.2,smoothstep(0.,.8,s));tr*=exp(-m*1.7);z+=st;}}" +
    "o=vec4(col*k,1.);}";

  var HAZE = HEAD + NOISE + RAY + "uniform float clear;" +
    "void main(){vec3 rd=ray();float a=fbm(rd*2.2+vec3(T*.05,1.,T*.03)),b=fbm(rd*3.6+a*2.6+vec3(4.,T*.07,2.));vec2 p=(uv*2.-1.)*vec2(asp,1.);float r=length(p)/max(asp,1.);" +
    "float open=smoothstep(-.35,.55,clear*2.3-.45-r*.9-(b-.45)*1.6);vec3 fog=mix(vec3(.86,.20,.10),vec3(1.,.72,.34),smoothstep(.28,.72,b))*(.34+1.1*b*b);fog+=vec3(1.,.55,.25)*pow(ridge(rd*5.+b*3.+T*.12),6.)*.35;" +
    "vec3 deep=mix(vec3(.030,.012,.075),vec3(.018,.050,.115),smoothstep(.3,.7,a))*(.6+1.1*b)+vec3(.20,.05,.05)*pow(smoothstep(.42,.8,b),2.)*.6;" +
    "float lip=open*(1.-open)*4.;o=vec4((mix(fog,deep,open)+vec3(1.,.46,.16)*lip*.22)*k,1.);}";

  var CLOUD = HEAD + NOISE + RAY + "uniform vec4 lamp[6];uniform float squeeze;" +
    "void main(){vec3 rd=ray(),col=vec3(0.);float n=34.,z0=1.2,st=(12.5-z0)/n,z=z0+st*grain(),tr=1.;" +
    "for(float i=0.;i<n;i++){vec3 p=ro+rd*z;vec3 w=p*.34+vec3(11.,2.+T*.012,5.);float a=fb3(w),b=fb3(w*2.6+a*2.2+vec3(0.,0.,T*.02)),c=ridge(w*5.4+b*1.6);" +
    "float d=1.7*smoothstep(mix(.44,.53,squeeze),.80,a*.60+b*.42+c*.09);vec3 li=vec3(.030,.052,.125)*(1.-.45*squeeze)+vec3(.05,.03,.08)*c*c;" +
    "for(int j=0;j<6;j++){vec3 g=p-lamp[j].xyz;float q=dot(g,g),y=lamp[j].w;float hole=smoothstep(.04,.62,q/max(y*1.5,.001));d*=mix(1.,hole,min(y,1.));" +
    "li+=y*(vec3(.26,.62,1.)*1.3/(.10+q*.95)+vec3(1.,.20,.36)*1.7*exp(-pow((q-1.7*y)/(.7+y),2.))+mix(vec3(.05,.34,.46),vec3(.42,.12,.40),smoothstep(.40,.60,a))*.62/(1.+q*.30));}" +
    "float m=d*st;col+=tr*li*m*1.35*(.25+1.3*c*c);tr*=exp(-m*1.35);z+=st;if(tr<.02)break;}" +
    "o=vec4(col*k,1.);}";

  var SHELL = HEAD + NOISE + RAY + "uniform float s;" +
    "void main(){vec3 rd=ray(),col=vec3(0.);float R=6.6*(1.-exp(-.95*s))+.05;vec2 h=ball(rd,R*1.14);if(h.y>h.x){float n=30.,st=(h.y-h.x)/n,z=h.x+st*grain(),tr=1.;" +
    "for(float i=0.;i<n;i++){vec3 q=(ro+rd*z)/R;float e=length(q);vec3 w=q*2.3+vec3(2.,9.,4.);float a=fb3(w*1.2),b=ridge(w*1.9+a*2.6),c=ridge(w*4.3+a*3.),lum=a*.5+ns(w*.8+7.)*.5;" +
    "float y=e-.80-(a-.5)*.42,sh=exp(-y*y*30.);float fil=pow(b,9.)*2.2+pow(c,11.)*1.8+pow(b*c,6.)*2.;" +
    "vec3 hue=mix(mix(vec3(.10,.80,.86),vec3(.22,.38,1.),smoothstep(.44,.56,ns(w*1.4+3.))),mix(vec3(1.,.20,.24),vec3(1.,.66,.22),smoothstep(.40,.62,ns(w*1.7+11.))),smoothstep(.43,.57,lum));" +
    "float m=st/R;vec3 em=hue*sh*(.02+fil)*1.0+vec3(.24,.34,1.)*exp(-e*e*2.4)*(.02+.20*a*a*a)*.5+vec3(1.,.86,.64)*exp(-e*e*30.)*exp(-s*2.)*6.;" +
    "col+=tr*em*m*1.7*(1.+2.2*exp(-s*2.6));tr*=exp(-sh*(.25+fil)*m*1.9);z+=st;}}o=vec4(col*k,1.);}";

  var DISK = HEAD + NOISE + SWIRL + RAY + "uniform float t,sunup;" +
    "void main(){vec3 rd=ray(),col=vec3(0.);float late=smoothstep(1.2,2.6,t);" +
    "float a=fbm(rd*2.6+vec3(3.1,1.7,t*.02)),b=fbm(rd*4.1+a*1.6+vec3(9.,2.,5.));" +
    "float mid=exp(-pow((t-2.5)*.95,2.));col+=late*(1.+.7*mid)*(vec3(.10,.035,.22)*smoothstep(.35,.8,a)+vec3(.30,.05,.20)*pow(smoothstep(.42,.85,b),2.)+vec3(.02,.09,.17)*smoothstep(.5,.85,fbm(rd*3.+7.)));" +
    "float dk=smoothstep(1.9,3.7,t);if(dk>0.&&abs(rd.y)>.0008){float h=-ro.y/rd.y;if(h>0.){vec2 g=(ro+rd*h).xz;float r=length(g);if(r<8.){" +
    "float th=swirl(r,t),c=cos(th),q=sin(th);vec2 z=mat2(c,q,-q,c)*g;float n=fbm(vec3(z*1.35,t*.12)),m=fb3(vec3(z*3.4,4.+t*.2)),f=ns(vec3(z*11.,9.));" +
    "float arm=.55+.45*cos(2.*(atan(g.y,g.x)+swirl(r,t)*.62)+n*4.);float sw=smoothstep(2.4,3.,t)*(1.-smoothstep(4.3,5.,t));float den=smoothstep(.32,.72,n*mix(.66,.42,sw)+arm*mix(.24,.46,sw)+m*.2+f*.05);" +
    "float ring=.55+.45*sin(r*7.5+n*2.2);den*=mix(1.,ring,smoothstep(4.,5.2,t));den*=smoothstep(.25,.9,r)*(1.-smoothstep(3.6,6.6,r));" +
    "vec3 tint=mix(mix(vec3(1.,.64,.32),vec3(.98,.33,.20),smoothstep(.6,2.2,r)),mix(vec3(.62,.12,.46),vec3(.16,.22,.62),smoothstep(3.6,5.8,r)),smoothstep(2.,4.2,r));" +
    "float lit=.55+.5*exp(-r*r*.7)+.8*sunup/(.55+r*.55);" +
    "col+=tint*den*lit*dk*(1.-smoothstep(5.4,6.5,t)*.35);}}}" +
    "o=vec4(col*k,1.);}";

  var BACK = HEAD + NOISE + "in vec2 uv;out vec4 o;uniform sampler2D gas;uniform float T,asp,tn,flash,kin,s,sky,seed,ray;uniform vec2 c0,gp;uniform vec3 ax,ay,az,sun,ring;" +
    "float star(vec3 d,float k){vec3 g=d*k,i=floor(g);float h=h1(i);if(h<.965)return 0.;vec3 f=fract(g)-.5-(vec3(h1(i+3.),h1(i+7.),h1(i+11.))-.5)*.5;float l=dot(f,f);return exp(-l*90.)*(h-.965)*28.*(.7+.3*sin(T*2.+h*900.));}" +
    "void main(){vec2 v=(uv*2.-1.)*vec2(asp,1.);vec3 d=normalize(ax*v.x*tn+ay*v.y*tn+az),col=(texture(gas,uv+gp*vec2(.9,.35)).rgb+texture(gas,uv+gp*vec2(-.35,.9)).rgb+texture(gas,uv+gp*vec2(-.9,-.35)).rgb+texture(gas,uv+gp*vec2(.35,-.9)).rgb)*.25;" +
    "if(sky>0.)col+=sky*(vec3(.85,.9,1.)*star(d,42.)+vec3(1.,.8,.7)*star(d+4.,26.));" +
    "vec2 q=v-c0;float r=length(q),an=atan(q.y,q.x);" +
    "if(seed>0.){float z=mix(.0010,.0075,seed)*(1.+.10*sin(T*5.)+.10*sin(T*8.3));vec2 cs=vec2(cos(an),sin(an));float f=ns(vec3(cs*5.,r*5.+T*2.4)),g=ns(vec3(cs*13.,r*9.+T*3.4));" +
    "col+=vec3(1.,.93,.82)*(z/(r*r*9.+z*.05)*.045+exp(-r*mix(60.,22.,seed))*.55);col+=mix(vec3(.55,.16,.62),vec3(1.,.50,.22),exp(-r*5.))*pow(f*.65+g*.45,3.)*exp(-r*mix(8.,3.1,seed))*1.5*seed*smoothstep(0.,.05,r);" +
    "float w=fract(T*.55);col+=vec3(.85,.45,.55)*exp(-pow((r-(1.-w)*.62)/.014,2.))*w*w*.20*seed;}" +
    "if(s>0.){float R=ring.x*(1.-exp(-1.5*s)),w=.012+.05*s;col+=(vec3(.75,.88,1.)*exp(-pow((r-R)/w,2.))+vec3(1.,.45,.7)*exp(-pow((r-R*.93)/(w*1.6),2.))*.6)*exp(-ring.y*s)*ring.z;" +
    "col+=vec3(1.,.86,.62)*pow(ns(vec3(cos(an)*7.,sin(an)*7.,s*1.5)),4.)*exp(-r*1.1)*ray;}" +
    "if(sun.z>0.){vec2 e=v-sun.xy;float l=length(e),z=sun.z,x=l/z,a2=atan(e.y,e.x);float fl=.82+.32*ns(vec3(cos(a2)*3.,sin(a2)*3.,T*.7))+.16*ns(vec3(cos(a2)*9.,sin(a2)*9.,T));" +
    "float core=exp(-x*x*x*.9);vec3 su=vec3(1.,.88,.60)*core*mix(1.6,6.,kin)+vec3(1.,.62,.24)*fl*(1.7/(1.+x*x*.75))+vec3(1.,.34,.14)*fl*.42/(1.+x*.5)*exp(-x*.055);" +
    "su+=vec3(1.,.75,.5)*exp(-abs(e.y)/z*7.)*exp(-abs(e.x)/z*.13)*.55*kin;col+=su*mix(vec3(.62,.24,.16),vec3(1.),kin);}" +
    "float fv=flash*exp(-r*mix(1.7,.12,smoothstep(.2,1.3,flash)));col+=fv*mix(vec3(1.,.34,.22),vec3(1.,.95,.86),smoothstep(.12,.8,fv));o=vec4(col,1.);}";

  var MOVE = SWIRL + "uniform float t,dt;uniform vec3 E;" +
    "vec3 g3(vec4 v){return vec3(sqrt(-2.*log(v.x+1e-4))*cos(6.2832*v.y),sqrt(-2.*log(v.z+1e-4))*cos(6.2832*v.w),sqrt(-2.*log(v.x+1e-4))*sin(6.2832*v.y));}" +
    "float hs(float n){return fract(sin(n*91.345)*47453.21);}" +
    "vec3 at(float t,out float near){float s=max(t-.6,0.);" +
    "float z=a.x*2.-1.,rr=sqrt(1.-z*z),ph=a.y*6.2832;vec3 d=vec3(rr*cos(ph),z,rr*sin(ph));float lump=.62+.38*sin(d.x*5.+2.)*sin(d.y*6.+1.)*sin(d.z*5.5);" +
    "float sp=(.12+1.05*pow(a.z,1.35))*(.55+.75*lump);vec3 p1=d*sp*11.*(1.-exp(-1.35*s));p1+=.5*(1.-exp(-s))*vec3(sin(p1.y*1.1+s),sin(p1.z*1.2+1.7*s),sin(p1.x*1.3-s));" +
    "float k=floor(a.w*18.),A=k*2.39996,H=hs(k+1.),R=2.6+3.6*hs(k+7.);float u=max(t-1.3,0.);vec3 g=g3(b);" +
    "float ang=A+.16*u*u+.42*u,tail=pow(b.x,2.)*mix(.25,1.7,smoothstep(1.8,3.4,t));float cr=R*mix(1.12,.72,smoothstep(1.6,3.3,t));" +
    "vec3 p2=vec3(cos(ang-tail)*cr,(H-.5)*3.6*(1.-.75*smoothstep(1.8,3.3,t)),sin(ang-tail)*cr)+g*mix(.62,.34,smoothstep(1.6,2.7,t))*(.6+H);" +
    "float r=.5+5.6*pow(b.y,.78);r+=.085*sin(r*7.5+3.4)*smoothstep(3.8,5.,t);float th=A*2.+(b.z-.5)*2.4+swirl(r,t)*-1.;" +
    "vec3 p3=vec3(cos(-th)*r,g.y*(.035+.03*r)*mix(2.6,1.,smoothstep(3.,4.4,t)),sin(-th)*r);" +
    "float j=a.z*.55;p1=mix(p1,p2,smoothstep(1.05+j,2.25+j,t));p1=mix(p1,p3,smoothstep(2.45+j,3.85+j,t));near=0.;" +
    "if(b.w<.16){float f=b.w/.16,m=smoothstep(4.5+f*.5,5.3+f*.5,t),e=mix(1.9,.05,smoothstep(4.9+f*.6,6.15+f*.4,t))*(.35+.65*a.z),q=a.y*6.2832+5.5*(t-4.5)/(.35+e);" +
    "vec3 p4=E+vec3(cos(q)*e,g.y*.05*e+sin(q)*e*.16,sin(q)*e);p1=mix(p1,p4,m);near=m;}return p1;}";
  var PAINT = "uniform float k;uniform vec3 hue;vec3 paint(vec3 p,float t){float s=t-.6;vec3 hot=mix(vec3(1.,.97,.9),vec3(1.,.72,.34),smoothstep(.0,.55,s));hot=mix(hot,mix(vec3(1.,.36,.22),vec3(.72,.24,.86),a.w),smoothstep(.45,1.7,s));" +
    "hot=mix(hot,hue*(.5+.8*dot(hot,vec3(.34))),step(a.y,.55)*min(hue.x+hue.y,1.)*(1.-smoothstep(1.,2.1,s)));" +
    "float r=length(p.xz);vec3 disk=mix(mix(vec3(1.,.90,.66),vec3(1.,.52,.26),smoothstep(.7,2.4,r)),mix(vec3(.94,.32,.46),vec3(.42,.52,1.),smoothstep(3.2,5.6,r)),smoothstep(2.2,4.2,r));" +
    "return k*mix(hot,mix(disk,vec3(1.),pow(a.y,6.)*.7),smoothstep(2.2,3.7,t));}";
  var DUST = HEAD + "in vec4 a,b;uniform mat4 vp;uniform float px;out vec4 c;" + MOVE + PAINT +
    "void main(){float n;vec3 p=at(t,n);vec4 q=vp*vec4(p,1.);gl_Position=q;float s=t-.6,big=pow(a.y,9.);float w=max(q.w,.05);" +
    "float z=px*(.018+.055*big+.012*n)*mix(1.25,1.,smoothstep(.5,2.,s))/w;gl_PointSize=clamp(z,1.3,px*.05);" +
    "float al=smoothstep(.0,.05,s)*mix(.95,.55,smoothstep(.4,2.2,s))*smoothstep(.35,1.4,w)*min(1.,z/1.3+.25);al*=1.-smoothstep(6.05,6.5,t)*n;al*=mix(.10,1.,smoothstep(0.,1.1,s))*mix(1.,.42,smoothstep(4.1,5.3,t));" +
    "c=vec4(paint(p,t)*al*(1.+.9*n),1.);if(q.w<.05)gl_Position=vec4(2.,2.,2.,1.);}";
  var DOT = HEAD + "in vec4 c;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;o=vec4(c.rgb*(exp(-r*4.5)-.011),0.);}";
  var LINE = HEAD + "in vec4 a,b;in float e;uniform mat4 vp;out vec4 c;" + MOVE + PAINT +
    "void main(){float n;float s=t-.6;vec3 p=at(t-e*dt,n);vec4 q=vp*vec4(p,1.);gl_Position=q;" +
    "float al=smoothstep(0.,.04,s)*(1.-e)*(mix(1.,.0,smoothstep(.55,1.7,s))+.32*smoothstep(3.,4.,t)*(1.-smoothstep(5.6,6.4,t)))*smoothstep(.3,1.2,q.w);c=vec4(paint(p,t)*al,1.);if(q.w<.05)gl_Position=vec4(2.,2.,2.,1.);}";
  var FLAT = HEAD + "in vec4 c;out vec4 o;void main(){o=vec4(c.rgb,0.);}";

  var MOTE = HEAD + "in vec4 a,b;uniform mat4 vp;uniform float px,T,k,heat;uniform vec3 ro,hue;out vec4 c;" +
    "void main(){vec3 v=(b.xyz-.5),box=vec3(13.,8.,12.);vec3 p=a.xyz*box+v*T*.22+heat*.30*vec3(sin(T*(5.+9.*b.x)+a.w*40.),sin(T*(6.+8.*b.y)+a.w*70.),sin(T*(4.+9.*b.z)+a.w*90.));p=ro+(fract((p-ro)/box+.5)-.5)*box;p.z-=5.;" +
    "vec4 q=vp*vec4(p,1.);gl_Position=q;float w=max(q.w,.05),z=px*(.010+.030*pow(b.w,8.))/w;gl_PointSize=clamp(z,1.4,px*.035);" +
    "float al=smoothstep(.4,1.6,w)*(1.-smoothstep(6.,10.5,w))*min(1.,z/1.4)*(.35+.65*pow(.5+.5*sin(T*(1.+3.*b.x)+a.w*50.),2.));c=vec4(mix(hue,vec3(1.),pow(b.w,5.))*al*k,1.);if(q.w<.05)gl_Position=vec4(2.,2.,2.,1.);}";

  var SPARK = HEAD + "in vec4 a;in vec3 b;in float e;uniform mat4 vp;uniform float T;out vec4 c;" +
    "void main(){float s=T-a.w-e*.05,l=.45+.75*fract(b.x*7.13+b.y*3.7);float u=max(s,0.);vec3 p=a.xyz+b*(1.-exp(-3.2*u));vec4 q=vp*vec4(p,1.);gl_Position=q;" +
    "float k=1.-clamp((T-a.w)/l,0.,1.);float al=step(a.w,T)*k*k*(1.-.85*e);c=vec4(mix(vec3(1.,.32,.10),vec3(1.,.93,.70),k)*al*1.7,1.);if(q.w<.05||al<=0.)gl_Position=vec4(2.,2.,2.,1.);}";

  var CARD = HEAD + "in vec2 q;in vec4 a,b;uniform mat4 vp;uniform float asp,tn;out vec4 d;out vec2 p;out float fade;void main(){vec4 c=vp*vec4(a.xyz,1.);p=q;d=b;fade=smoothstep(.5,1.5,c.w);c.xy+=q*a.w/tn*vec2(1./asp,1.);gl_Position=c.w<.3?vec4(2.,2.,2.,1.):c;}";
  var SOFT = HEAD + "in vec4 d;in vec2 p;out vec4 o;void main(){float r=length(p);if(r>1.)discard;float k=pow(1.-r,2.4);o=vec4(d.rgb*d.a*(k+.8*exp(-r*r*60.)),0.);}";
  var STAR = HEAD + "in vec4 d;in vec2 p;in float fade;out vec4 o;void main(){float r=length(p);vec2 e=abs(p),x=abs(mat2(.7071,.7071,-.7071,.7071)*p);float cut=1.-smoothstep(.55,1.,r);" +
    "float sp=exp(-e.x*95.)*exp(-e.y*4.6)+exp(-e.y*95.)*exp(-e.x*4.6)+.35*(exp(-x.x*120.)*exp(-x.y*9.)+exp(-x.y*120.)*exp(-x.x*9.));" +
    "vec3 c=vec3(1.)*exp(-r*r*900.)*7.+d.rgb*(exp(-r*r*160.)*2.2+.035/(r*r*18.+.05)*.55+sp*1.3);o=vec4(c*d.a*cut*fade,0.);}";

  var ATOM = HEAD + NOISE + "uniform float T;in vec4 d;in vec2 p;in float fade;out vec4 o;" +
    "float speck(vec2 g){vec2 i=floor(g);float a=h1(vec3(i,3.)),b=h1(vec3(i,9.)),c=h1(vec3(i,17.)),w=T*(.7+c*.9)+c*9.,n=floor(w),f=w-n;vec2 e=vec2(h1(vec3(i,n)),h1(vec3(i,n+40.)))*.6+.2;float l=length(g-i-e);return exp(-l*l*mix(60.,130.,b))*sin(f*3.1416)*step(.25,a);}" +
    "vec4 bead(vec2 c,float r,vec3 k,vec4 u){vec2 g=(p-c)/r;float l=dot(g,g);if(l>1.)return u;vec3 n=vec3(g,sqrt(1.-l));float f=max(dot(n,normalize(vec3(-.45,.65,.65))),0.);vec3 s=k*(.28+1.15*f)+vec3(1.)*pow(max(dot(n,normalize(vec3(-.35,.5,1.))),0.),26.)*.7+k*pow(1.-n.z,2.)*.5;float a=(1.-smoothstep(.86,1.,l))*d.w;return vec4(s,1.)*a+u*(1.-a);}" +
    "void main(){float r=length(p);if(r>1.)discard;float he=step(.5,d.x),y=d.y,on=y<0.?0.:1.-exp(-y*2.6);vec3 hue=mix(vec3(.24,.62,1.),vec3(1.,.70,.28),he);" +
    "float R=mix(.80,.66,he);float cl=exp(-r*r/(R*R)*3.6),edge=exp(-pow((r-R*.80)/.075,2.));vec2 w=vec2(cos(d.z+T*.22),sin(d.z+T*.22));vec2 u=mat2(w.x,w.y,-w.y,w.x)*p;" +
    "float dots=(speck(u*13.+d.z)+speck(u.yx*mat2(.8,.6,-.6,.8)*17.+d.z*3.+7.)*.8+speck(u*mat2(.6,.8,-.8,.6)*23.+d.z*5.)*.6)*cl*1.9;" +
    "vec3 c=hue*(cl*.30+edge*.13+.10*pow(cl,3.))*on;c+=mix(hue,vec3(1.),.35)*dots*on*d.w;" +
    "if(y>0.){float q=y*.72;c+=mix(hue,vec3(1.),.6)*exp(-pow((r-q)/(.03+.05*y),2.))*exp(-y*3.2)*1.5*(1.-smoothstep(.7,1.,r))+vec3(1.)*exp(-r*r*18.)*exp(-y*6.)*1.4;}" +
    "c+=mix(vec3(1.,.42,.30),vec3(1.,.62,.30),he)*exp(-r*r*mix(190.,120.,he))*.9;c*=1.-smoothstep(.82,1.,r);vec4 k=vec4(c,0.);" +
    "vec3 P=vec3(1.,.30,.22),Q=vec3(.55,.60,.74);if(he<.5)k=bead(vec2(0.),.078,P,k);else{float g=d.z+T*.6;for(int i=0;i<4;i++){float a=g+float(i)*1.5708;k=bead(vec2(cos(a),sin(a)*.82)*.066,.070,i%2==0?P:Q,k);}}" +
    "o=k*fade;}";

  var STONE = HEAD + NOISE + "in vec4 d;in vec2 p;in float fade;out vec4 o;void main(){float c=cos(d.y),s=sin(d.y),r=length(p);" +
    "vec2 u=mat2(c,s,-s,c)*p;float an=atan(u.y,u.x);float R=.52+.46*fb3(vec3(cos(an)*1.15,sin(an)*1.15,d.x*37.))+.07*ns(vec3(cos(an)*5.,sin(an)*5.,d.x*11.));if(r>R)discard;" +
    "float z=sqrt(max(1.-r*r/(R*R),0.));vec3 n=vec3(u/R,z),f=n*1.7+d.x*17.;float e=.07,h=fbm(f);vec3 g=vec3(fbm(f+vec3(e,0,0))-h,fbm(f+vec3(0,e,0))-h,fbm(f+vec3(0,0,e))-h)/e;" +
    "float pit=smoothstep(.16,.0,abs(ns(f*1.9+5.)-.30));n=normalize(n-g*1.05);n.xy=mat2(c,-s,s,c)*n.xy;vec3 L=normalize(vec3(cos(d.z),sin(d.z),.35));float df=max(dot(n,L),0.),rim=pow(1.-z,2.5);" +
    "vec3 base=mix(vec3(.25,.15,.22),vec3(.60,.41,.36),smoothstep(.3,.7,h));base=mix(base,base*vec3(.72,.86,1.12),step(.55,fract(d.x*7.3))*.8);base*=1.-.30*pit;vec3 col=base*(.13+1.5*df*vec3(1.,.84,.70))+vec3(.32,.13,.42)*rim*.55;" +
    "float hot=pow(1.-abs(2.*ns(f*2.1+3.)-1.),7.)+.5*pow(1.-abs(2.*ns(f*4.6+8.)-1.),9.);col=mix(col,vec3(1.,.36,.07)*(.6+hot),clamp(hot*1.5,0.,1.)*d.w)+vec3(.55,.10,.05)*d.w*d.w*(.25+.6*rim);float edge=1.-smoothstep(R-.035,R,r);o=vec4(col,1.)*edge*fade;}";

  var BALL = HEAD + "in vec2 q;uniform vec4 box;out vec2 p;void main(){p=q*1.9;gl_Position=vec4(box.xy+q*1.9*box.zw,0.,1.);}";
  var GIANT = HEAD + NOISE + "in vec2 p;out vec4 o;uniform float T,k,hot;void main(){float r=length(p);if(r>1.9)discard;float an=atan(p.y,p.x);vec2 cs=vec2(cos(an),sin(an));" +
    "float ro=max(r-1.,0.),fl=ns(vec3(cs*2.6,T*.5)),fm=ns(vec3(cs*7.,ro*3.-T*.9)),fn=ns(vec3(cs*17.,ro*6.-T*1.5));float ex=1.-smoothstep(1.3,1.9,r);" +
    "vec3 halo=(vec3(1.,.36,.12)*exp(-ro*5.2)*(.35+.7*fl)+vec3(1.,.60,.28)*exp(-ro*16.)*(.5+.8*fm)+vec3(1.,.45,.18)*pow(fm*.6+fn*.5,3.)*exp(-ro*4.4)*1.5)*ex*mix(1.,1.7,hot);if(r>1.){o=vec4(halo*k,0.);return;}" +
    "float z=sqrt(max(1.-r*r,0.));vec3 n=vec3(p,z);float a=T*.16,c=cos(a),s=sin(a);vec3 m=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z)*1.7+3.;float w=fbm(m*1.5+T*.06),g=fbm(m*2.7+w*2.6-T*.09),f=ridge(m*4.6+g*3.+T*.10),q=ridge(m*9.+w*4.-T*.16);" +
    "float x=clamp(.18+g*.95+pow(f,5.)*.42+pow(q,8.)*.30-smoothstep(.56,.75,w)*.35,0.,1.3)*(.42+.62*z)+hot*.75;" +
    "vec3 col=mix(vec3(.30,.02,.03),vec3(.92,.16,.05),smoothstep(.10,.42,x));col=mix(col,vec3(1.,.50,.14),smoothstep(.36,.66,x));col=mix(col,vec3(1.,.90,.62),smoothstep(.62,1.05,x));" +
    "col*=.55+1.35*x;col+=vec3(1.,.30,.10)*pow(1.-z,3.)*.8;float pw=fwidth(r),al=1.-smoothstep(1.-pw*2.,1.,r);o=vec4(col*al+halo*(1.-al),al)*k;}";

  var EARTH = HEAD + NOISE + "in vec2 p;out vec4 o;uniform float T,melt,grow;uniform vec3 L;uniform vec4 hit[8];" +
    "void main(){float r=length(p);if(r>1.6)discard;float pxw=fwidth(r);vec3 halo=mix(vec3(1.,.40,.13),vec3(.45,.55,1.),1.-melt);" +
    "float ro=max(r-1.,0.),g=(exp(-ro*9.)*.55+exp(-ro*30.)*.7)*(1.-smoothstep(1.25,1.6,r));vec3 air=mix(halo,vec3(1.,.62,.42),.3)*g*mix(1.,.75,1.-melt)*(.65+.5*max(dot(p/r,L.xy),0.))*grow;if(r>1.){o=vec4(air,0.);return;}" +
    "float z=sqrt(max(1.-r*r,0.));vec3 n=vec3(p,z);float a=T*.17,c=cos(a),s=sin(a);vec3 m=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);m.xy=mat2(.93,.36,-.36,.93)*m.xy;" +
    "vec3 w=m*2.1+vec3(2.7,.4,1.3);float warp=fbm(w*1.3);vec3 y=w+warp*1.15;float e=.05,h=fbm(y*1.9);vec3 gr=vec3(fbm((y+vec3(e,0,0))*1.9)-h,fbm((y+vec3(0,e,0))*1.9)-h,fbm((y+vec3(0,0,e))*1.9)-h)/e;" +
    "vec3 nn=normalize(n-gr*.22);float cool=1.-melt,big=pow(ridge(y*1.55),mix(5.,15.,cool)),mid=pow(ridge(y*3.4+5.),mix(7.,20.,cool))*.85,fine=pow(ridge(y*7.8+9.),mix(8.,18.,cool))*mix(.5,.26,cool);float sea=smoothstep(.40,.30,h+.10*cool);" +
    "float lava=clamp(max(max(big,mid),fine)*(1.1+melt)+sea*1.0+melt*melt*(.62-h)*2.,0.,1.7);" +
    "vec3 crust=mix(mix(vec3(.12,.045,.10),vec3(.40,.17,.17),smoothstep(.3,.72,h)),mix(vec3(.07,.05,.10),vec3(.40,.25,.24),smoothstep(.32,.7,h)),cool);float df=max(dot(nn,L),0.),wrap=max(dot(n,L)*.8+.2,0.);" +
    "vec3 col=crust*(.16+mix(1.7,2.9,cool)*df*vec3(1.,.88,.76)+.25*wrap);vec3 fire=mix(vec3(.62,.05,.05),mix(vec3(1.,.34,.05),vec3(1.,.86,.42),smoothstep(.75,1.35,lava)),smoothstep(.15,.7,lava))*mix(1.,.82,cool*wrap);" +
    "col=mix(col,fire*(1.05+.12*sin(T*1.4+h*20.)),smoothstep(.12,.42,lava));" +
    "for(int i=0;i<8;i++){float u=T-hit[i].w;if(u>0.&&u<2.2){float q=distance(n,hit[i].xyz);col+=vec3(1.,.80,.46)*(exp(-q*q*150.)*2.4+exp(-q*q*24.)*.5)*exp(-u*2.8)*1.6+vec3(1.,.40,.12)*exp(-pow((q-.06-u*.42)*mix(26.,13.,min(u,1.)),2.))*exp(-u*2.)*1.1;}}" +
    "float cl=smoothstep(.44,.70,fbm(vec3(m.x*1.5,m.y*3.4,m.z*1.5)*1.6+fbm(m*2.6)*1.7+T*.03))*cool;col=mix(col,vec3(.98,.84,.80)*(.05+1.15*wrap*wrap+.12*df),cl*.78);" +
    "float rim=pow(1.-z,2.6);col+=mix(vec3(1.,.42,.16),vec3(.52,.62,1.),cool)*rim*(.45+.9*max(dot(n,L)+.35,0.));col*=.78+.22*z;" +
    "float al=1.-smoothstep(1.-pxw*2.,1.,r);o=vec4(col*al+air*(1.-al),al);}";

  var HALF = HEAD + "in vec2 uv;out vec4 o;uniform sampler2D s;uniform vec2 d;uniform float cut;void main(){vec3 c=(texture(s,uv+d*vec2(-.5,-.5)).rgb+texture(s,uv+d*vec2(.5,-.5)).rgb+texture(s,uv+d*vec2(-.5,.5)).rgb+texture(s,uv+d*vec2(.5,.5)).rgb)*.25;float l=max(c.r,max(c.g,c.b));o=vec4(min(c*smoothstep(cut,cut+.45,l+.0001),vec3(6.)),1.);}";
  var BLUR = HEAD + "in vec2 uv;out vec4 o;uniform sampler2D s;uniform vec2 d;void main(){vec3 c=texture(s,uv).rgb*.227;c+=(texture(s,uv+d*1.385).rgb+texture(s,uv-d*1.385).rgb)*.316;c+=(texture(s,uv+d*3.231).rgb+texture(s,uv-d*3.231).rgb)*.0703;o=vec4(c,1.);}";
  var FINAL = HEAD + "in vec2 uv;out vec4 o;uniform sampler2D s,b1,b2,b3;uniform float T,asp,flash,dim;uniform vec2 jolt;" +
    "void main(){vec2 u=uv+jolt,k=(uv-.5)*length(jolt)*.6;vec3 c=vec3(texture(s,u+k).r,texture(s,u).g,texture(s,u-k).b)+texture(b1,u).rgb*.26+texture(b2,u).rgb*.30+texture(b3,u).rgb*.36;c*=dim;" +
    "float m=max(max(c.r,max(c.g,c.b)),1e-4);c*=(1.-exp(-m*1.18))/m*1.02;c=mix(c,vec3(1.,.985,.95),smoothstep(1.6,7.,m)*.85);vec2 v=(uv-.5)*vec2(min(asp,1.4),1.);c*=1.-.62*(1.-clamp(flash*1.4,0.,1.))*smoothstep(.32,1.05,length(v)*1.25);" +
    "c=pow(c,vec3(.94));float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+T*7.)*43758.5453);c+=(g-.5)*.018;o=vec4(c,1.);}";

  window.Chem.intro = { glsl: {
    fire: [QUAD, FIRE], haze: [QUAD, HAZE], cloud: [QUAD, CLOUD], shell: [QUAD, SHELL], disk: [QUAD, DISK], back: [QUAD, BACK],
    dust: [DUST, DOT], line: [LINE, FLAT], mote: [MOTE, DOT], spark: [SPARK, FLAT], glow: [CARD, SOFT], star: [CARD, STAR], atom: [CARD, ATOM], rock: [CARD, STONE],
    giant: [BALL, GIANT], ball: [BALL, EARTH], half: [QUAD, HALF], blur: [QUAD, BLUR], fin: [QUAD, FINAL]
  } };
})();
