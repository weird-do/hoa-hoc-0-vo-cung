(function () {
  var Chem = window.Chem, root = document.documentElement;
  var BANG = .6, SUN = 4.05, END = 7.3, OUT = .95, ORBIT = 3.5, SIZE = .42, TAU = Math.PI * 2;
  var busy = null;

  function T(vi, en) { return Chem.isEN() ? en : vi; }
  function ss(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function mix(a, b, p) { return a + (b - a) * p; }
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

  function keys(list, t) {
    if (t <= list[0][0]) return list[0][1];
    for (var i = 1; i < list.length; i++) if (t < list[i][0]) return mix(list[i - 1][1], list[i][1], ss(list[i - 1][0], list[i][0], t));
    return list[list.length - 1][1];
  }

  var NOISE = "float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}" +
    "float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}" +
    "const mat3 M3=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);" +
    "float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=M3*p*2.03;a*=.5;}return s;}" +
    "float fb3(vec3 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*ns(p);p=M3*p*2.03;a*=.5;}return s/.875;}";
  var HEAD = "#version 300 es\nprecision highp float;";
  var QUAD = HEAD + "in vec2 q;out vec2 uv;void main(){uv=q*.5+.5;gl_Position=vec4(q,0.,1.);}";
  var SWIRL = "float swirl(float r,float t){return 2.6*pow(max(r,.35),-1.35)*max(t-2.,0.)+1.5*log(max(r,.35));}";

  var GAS = HEAD + NOISE + SWIRL + "in vec2 uv;out vec4 o;uniform float t,asp,tn;uniform vec3 ro,ax,ay,az;uniform vec2 c0;" +
    "vec3 heat(float x){return x<.33?mix(vec3(.05,.01,.12),vec3(.62,.07,.38),x/.33):x<.66?mix(vec3(.62,.07,.38),vec3(1.,.42,.12),(x-.33)/.33):mix(vec3(1.,.42,.12),vec3(1.,.95,.8),(x-.66)/.34);}" +
    "void main(){vec2 p=(uv*2.-1.)*vec2(asp,1.)*tn;vec3 rd=normalize(ax*p.x+ay*p.y+az),col=vec3(0.);" +
    "float s=t-" + BANG.toFixed(2) + ",late=smoothstep(.7,2.4,s);" +
    "float a=fbm(rd*2.6+vec3(3.1,1.7,t*.02)),b=fbm(rd*4.1+a*1.6+vec3(9.,2.,5.));" +
    "float mid=exp(-pow((t-2.5)*.95,2.));col+=late*(1.+1.5*mid)*(vec3(.13,.03,.24)*smoothstep(.35,.8,a)+vec3(.30,.05,.20)*pow(smoothstep(.42,.85,b),2.)+vec3(.02,.09,.17)*smoothstep(.5,.85,fbm(rd*3.+7.)));" +
    "if(s>0.&&s<3.2){vec2 d=(uv*2.-1.)*vec2(asp,1.)-c0;float r=length(d),R=2.1*(1.-exp(-1.7*s))+.02;vec2 u=d/max(r,1e-3);" +
    "vec3 w=vec3(u*2.2,r*1.4-s*.9);float n=fbm(w+fbm(w*1.7+s*.3)*1.5),e=r/R;" +
    "float body=exp(-e*e*1.9)*(.35+1.5*n*n*1.6),rim=exp(-pow((e-.9+n*.35)*4.2,2.))*(.25+n);" +
    "float k=(body+rim*.8)*exp(-1.05*max(s-.12,0.));col+=heat(clamp(k*1.05,0.,1.))*k*1.25;}" +
    "float dk=smoothstep(1.9,3.7,t);if(dk>0.&&abs(rd.y)>.0008){float h=-ro.y/rd.y;if(h>0.){vec2 g=(ro+rd*h).xz;float r=length(g);if(r<8.){" +
    "float th=swirl(r,t),c=cos(th),q=sin(th);vec2 z=mat2(c,q,-q,c)*g;float n=fbm(vec3(z*1.35,t*.12)),m=fb3(vec3(z*3.4,4.+t*.2));" +
    "float arm=.55+.45*cos(2.*(atan(g.y,g.x)+swirl(r,t)*.62)+n*4.);float den=smoothstep(.32,.72,n*.7+arm*.24+m*.2);" +
    "float ring=.55+.45*sin(r*7.5+n*2.2);den*=mix(1.,ring,smoothstep(4.,5.2,t));den*=smoothstep(.25,.9,r)*(1.-smoothstep(3.6,6.6,r));" +
    "vec3 tint=mix(mix(vec3(1.,.64,.32),vec3(.98,.33,.20),smoothstep(.6,2.2,r)),mix(vec3(.62,.12,.46),vec3(.16,.22,.62),smoothstep(3.6,5.8,r)),smoothstep(2.,4.2,r));" +
    "float lit=.55+.5*exp(-r*r*.7)+.8*smoothstep(" + (SUN - .2).toFixed(2) + "," + (SUN + .7).toFixed(2) + ",t)/(.55+r*.55);" +
    "col+=tint*den*lit*dk*(1.-smoothstep(5.4,6.5,t)*.35);}}}" +
    "o=vec4(col,1.);}";

  var BACK = HEAD + NOISE + "in vec2 uv;out vec4 o;uniform sampler2D gas;uniform float t,asp,tn,flash,kin;uniform vec2 c0,res;uniform vec3 ax,ay,az;uniform vec3 sun;" +
    "float star(vec3 d,float k){vec3 g=d*k,i=floor(g);float h=h1(i);if(h<.965)return 0.;vec3 f=fract(g)-.5-(vec3(h1(i+3.),h1(i+7.),h1(i+11.))-.5)*.5;float l=dot(f,f);return exp(-l*90.)*(h-.965)*28.*(.7+.3*sin(t*3.+h*900.));}" +
    "void main(){vec2 v=(uv*2.-1.)*vec2(asp,1.);vec3 d=normalize(ax*v.x*tn+ay*v.y*tn+az),col=texture(gas,uv).rgb;float s=t-" + BANG.toFixed(2) + ";" +
    "float on=smoothstep(1.1,2.6,s);if(on>0.)col+=on*(vec3(.85,.9,1.)*star(d,42.)+vec3(1.,.8,.7)*star(d+4.,26.));" +
    "vec2 q=v-c0;float r=length(q);" +
    "if(s<0.){float k=t/" + BANG.toFixed(2) + ",z=mix(.006,.0022,k*k)*(1.+.25*sin(t*46.)*k);col+=vec3(1.,.93,.82)*(z/(r*r*9.+z*.05)*.045+exp(-r*mix(26.,60.,k))*.5);}" +
    "else{float R=2.9*(1.-exp(-1.5*s));float w=.012+.05*s;col+=(vec3(.75,.88,1.)*exp(-pow((r-R)/w,2.))+vec3(1.,.45,.7)*exp(-pow((r-R*.93)/(w*1.6),2.))*.6)*exp(-2.6*s)*1.3;" +
    "float an=atan(q.y,q.x);float ray=pow(ns(vec3(cos(an)*7.,sin(an)*7.,s*1.5)),4.)*exp(-r*1.1)*exp(-2.4*s)*5.;col+=vec3(1.,.86,.62)*ray;}" +
    "if(sun.z>0.){vec2 e=v-sun.xy;float l=length(e),z=sun.z,x=l/z,a2=atan(e.y,e.x);float fl=.82+.32*ns(vec3(cos(a2)*3.,sin(a2)*3.,t*1.3))+.16*ns(vec3(cos(a2)*9.,sin(a2)*9.,t*2.));" +
    "float core=exp(-x*x*x*.9);vec3 su=vec3(1.,.88,.60)*core*mix(1.6,6.,kin)+vec3(1.,.62,.24)*fl*(1.7/(1.+x*x*.75))+vec3(1.,.34,.14)*fl*.42/(1.+x*.5)*exp(-x*.055);" +
    "su+=vec3(1.,.75,.5)*exp(-abs(e.y)/z*7.)*exp(-abs(e.x)/z*.13)*.55*kin;col+=su*mix(vec3(.62,.24,.16),vec3(1.),kin);}" +
    "float fv=flash*exp(-r*mix(1.7,.12,smoothstep(.2,1.3,flash)));col+=fv*mix(vec3(1.,.34,.22),vec3(1.,.95,.86),smoothstep(.12,.8,fv));o=vec4(col,1.);}";

  var MOVE = SWIRL + "uniform float t,dt;uniform vec3 E;" +
    "vec3 g3(vec4 v){return vec3(sqrt(-2.*log(v.x+1e-4))*cos(6.2832*v.y),sqrt(-2.*log(v.z+1e-4))*cos(6.2832*v.w),sqrt(-2.*log(v.x+1e-4))*sin(6.2832*v.y));}" +
    "float hs(float n){return fract(sin(n*91.345)*47453.21);}" +
    "vec3 at(float t,out float near){float s=max(t-" + BANG.toFixed(2) + ",0.);" +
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
  var PAINT = "vec3 paint(vec3 p,float t){float s=t-" + BANG.toFixed(2) + ";vec3 hot=mix(vec3(1.,.97,.9),vec3(1.,.72,.34),smoothstep(.0,.55,s));hot=mix(hot,mix(vec3(1.,.36,.22),vec3(.72,.24,.86),a.w),smoothstep(.45,1.7,s));" +
    "float r=length(p.xz);vec3 disk=mix(mix(vec3(1.,.90,.66),vec3(1.,.52,.26),smoothstep(.7,2.4,r)),mix(vec3(.94,.32,.46),vec3(.42,.52,1.),smoothstep(3.2,5.6,r)),smoothstep(2.2,4.2,r));" +
    "return mix(hot,mix(disk,vec3(1.),pow(a.y,6.)*.7),smoothstep(2.2,3.7,t));}";

  var DUST = HEAD + "in vec4 a,b;uniform mat4 vp;uniform float px;out vec4 c;" + MOVE + PAINT +
    "void main(){float n;vec3 p=at(t,n);vec4 q=vp*vec4(p,1.);gl_Position=q;float s=t-" + BANG.toFixed(2) + ",big=pow(a.y,9.);float w=max(q.w,.05);" +
    "float z=px*(.018+.055*big+.012*n)*mix(1.25,1.,smoothstep(.5,2.,s))/w;gl_PointSize=clamp(z,1.3,px*.05);" +
    "float al=smoothstep(.0,.05,s)*mix(.95,.55,smoothstep(.4,2.2,s))*smoothstep(.35,1.4,w)*min(1.,z/1.3+.25);al*=1.-smoothstep(6.05,6.5,t)*n;al*=mix(.10,1.,smoothstep(0.,1.1,s))*mix(1.,.42,smoothstep(4.1,5.3,t));" +
    "c=vec4(paint(p,t)*al*(1.+.9*n),1.);if(q.w<.05)gl_Position=vec4(2.,2.,2.,1.);}";
  var DOT = HEAD + "in vec4 c;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;o=vec4(c.rgb*(exp(-r*4.5)-.011),0.);}";
  var LINE = HEAD + "in vec4 a,b;in float e;uniform mat4 vp;out vec4 c;" + MOVE + PAINT +
    "void main(){float n;float s=t-" + BANG.toFixed(2) + ";vec3 p=at(t-e*dt,n);vec4 q=vp*vec4(p,1.);gl_Position=q;" +
    "float al=smoothstep(0.,.04,s)*(1.-e)*(mix(1.,.0,smoothstep(.55,1.7,s))+.32*smoothstep(3.,4.,t)*(1.-smoothstep(5.6,6.4,t)))*smoothstep(.3,1.2,q.w);c=vec4(paint(p,t)*al,1.);if(q.w<.05)gl_Position=vec4(2.,2.,2.,1.);}";
  var FLAT = HEAD + "in vec4 c;out vec4 o;void main(){o=vec4(c.rgb,0.);}";

  var SPARK = HEAD + "in vec4 a;in vec3 b;in float e;uniform mat4 vp;uniform float t;uniform vec3 E;out vec4 c;" +
    "void main(){float s=t-a.w-e*.045,l=.35+.55*fract(b.x*7.13+b.y*3.7);float u=max(s,0.);vec3 o=a.x>50.?E+vec3(a.x-100.,a.yz):a.xyz;vec3 p=o+b*(1.-exp(-4.2*u));vec4 q=vp*vec4(p,1.);gl_Position=q;" +
    "float k=1.-clamp((t-a.w)/l,0.,1.);float al=step(a.w,t)*k*k*(1.-.85*e);c=vec4(mix(vec3(1.,.32,.10),vec3(1.,.93,.70),k)*al*1.7,1.);if(q.w<.05||al<=0.)gl_Position=vec4(2.,2.,2.,1.);}";

  var CARD = HEAD + "in vec2 q;in vec4 a,b;uniform mat4 vp;uniform float asp,tn;out vec4 d;out vec2 p;out float fade;void main(){vec4 c=vp*vec4(a.xyz,1.);p=q;d=b;fade=smoothstep(.5,1.5,c.w);c.xy+=q*a.w/tn*vec2(1./asp,1.);gl_Position=c.w<.3?vec4(2.,2.,2.,1.):c;}";
  var SOFT = HEAD + "in vec4 d;in vec2 p;out vec4 o;void main(){float r=length(p);if(r>1.)discard;float k=pow(1.-r,2.4);o=vec4(d.rgb*d.a*(k+.8*exp(-r*r*60.)),0.);}";

  var STONE = HEAD + NOISE + "in vec4 d;in vec2 p;in float fade;out vec4 o;void main(){float c=cos(d.y),s=sin(d.y),r=length(p);" +
    "vec2 u=mat2(c,s,-s,c)*p;float an=atan(u.y,u.x);float R=.52+.46*fb3(vec3(cos(an)*1.15,sin(an)*1.15,d.x*37.))+.07*ns(vec3(cos(an)*5.,sin(an)*5.,d.x*11.));if(r>R)discard;" +
    "float z=sqrt(max(1.-r*r/(R*R),0.));vec3 n=vec3(u/R,z),f=n*1.7+d.x*17.;float e=.07,h=fbm(f);vec3 g=vec3(fbm(f+vec3(e,0,0))-h,fbm(f+vec3(0,e,0))-h,fbm(f+vec3(0,0,e))-h)/e;" +
    "n=normalize(n-g*1.05);n.xy=mat2(c,-s,s,c)*n.xy;vec3 L=normalize(vec3(cos(d.z),sin(d.z),.35));float df=max(dot(n,L),0.),rim=pow(1.-z,2.5);" +
    "vec3 base=mix(vec3(.25,.15,.22),vec3(.60,.41,.36),smoothstep(.3,.7,h));vec3 col=base*(.13+1.5*df*vec3(1.,.84,.70))+vec3(.32,.13,.42)*rim*.55;" +
    "float hot=pow(1.-abs(2.*ns(f*2.1+3.)-1.),7.)+.5*pow(1.-abs(2.*ns(f*4.6+8.)-1.),9.);col=mix(col,vec3(1.,.36,.07)*(.6+hot),clamp(hot*1.5,0.,1.)*d.w)+vec3(.55,.10,.05)*d.w*d.w*(.25+.6*rim);float edge=1.-smoothstep(R-.035,R,r);o=vec4(col,1.)*edge*fade;}";

  var BALL = HEAD + "in vec2 q;uniform vec4 box;out vec2 p;void main(){p=q*1.6;gl_Position=vec4(box.xy+q*1.6*box.zw,0.,1.);}";
  var EARTH = HEAD + NOISE + "in vec2 p;out vec4 o;uniform float t,melt,grow;uniform vec3 L;uniform vec4 hit[6];" +
    "float ridge(vec3 x){return 1.-abs(2.*ns(x)-1.);}" +
    "void main(){float r=length(p);if(r>1.6)discard;float pxw=fwidth(r);vec3 halo=mix(vec3(1.,.40,.13),vec3(.45,.55,1.),1.-melt);" +
    "float ro=max(r-1.,0.),g=(exp(-ro*9.)*.55+exp(-ro*30.)*.7)*(1.-smoothstep(1.25,1.6,r));vec3 air=mix(halo,vec3(1.,.62,.42),.3)*g*mix(1.,.75,1.-melt)*(.65+.5*max(dot(p/r,L.xy),0.))*grow;if(r>1.){o=vec4(air,0.);return;}" +
    "float z=sqrt(max(1.-r*r,0.));vec3 n=vec3(p,z);float a=t*.36,c=cos(a),s=sin(a);vec3 m=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);m.xy=mat2(.93,.36,-.36,.93)*m.xy;" +
    "vec3 w=m*2.1+vec3(2.7,.4,1.3);float warp=fbm(w*1.3);vec3 y=w+warp*1.15;float e=.05,h=fbm(y*1.9);vec3 gr=vec3(fbm((y+vec3(e,0,0))*1.9)-h,fbm((y+vec3(0,e,0))*1.9)-h,fbm((y+vec3(0,0,e))*1.9)-h)/e;" +
    "vec3 nn=normalize(n-gr*.22);float cool=1.-melt,big=pow(ridge(y*1.55),mix(5.,15.,cool)),mid=pow(ridge(y*3.4+5.),mix(7.,20.,cool))*.85,fine=pow(ridge(y*7.8+9.),mix(8.,18.,cool))*mix(.5,.26,cool);float sea=smoothstep(.40,.30,h+.10*cool);" +
    "float lava=clamp(max(max(big,mid),fine)*(1.1+melt)+sea*1.0+melt*melt*(.62-h)*2.,0.,1.7);" +
    "vec3 crust=mix(mix(vec3(.12,.045,.10),vec3(.40,.17,.17),smoothstep(.3,.72,h)),mix(vec3(.07,.05,.10),vec3(.40,.25,.24),smoothstep(.32,.7,h)),cool);float df=max(dot(nn,L),0.),wrap=max(dot(n,L)*.8+.2,0.);" +
    "vec3 col=crust*(.16+mix(1.7,2.9,cool)*df*vec3(1.,.88,.76)+.25*wrap);vec3 fire=mix(vec3(.62,.05,.05),mix(vec3(1.,.34,.05),vec3(1.,.86,.42),smoothstep(.75,1.35,lava)),smoothstep(.15,.7,lava))*mix(1.,.82,cool*wrap);" +
    "col=mix(col,fire*(1.05+.12*sin(t*2.+h*20.)),smoothstep(.12,.42,lava));" +
    "for(int i=0;i<6;i++){float u=t-hit[i].w;if(u>0.&&u<1.6){float q=distance(n,hit[i].xyz);col+=vec3(1.,.80,.46)*(exp(-q*q*150.)*2.4+exp(-q*q*24.)*.5)*exp(-u*4.6)*1.6+vec3(1.,.40,.12)*exp(-pow((q-.06-u*.62)*mix(26.,13.,min(u,1.)),2.))*exp(-u*3.)*1.1;}}" +
    "float cl=smoothstep(.44,.70,fbm(vec3(m.x*1.5,m.y*3.4,m.z*1.5)*1.6+fbm(m*2.6)*1.7+t*.05))*cool;col=mix(col,vec3(.98,.84,.80)*(.05+1.15*wrap*wrap+.12*df),cl*.78);" +
    "float rim=pow(1.-z,2.6);col+=mix(vec3(1.,.42,.16),vec3(.52,.62,1.),cool)*rim*(.45+.9*max(dot(n,L)+.35,0.));col*=.78+.22*z;" +
    "float al=1.-smoothstep(1.-pxw*2.,1.,r);o=vec4(col*al+air*(1.-al),al);}";

  var HALF = HEAD + "in vec2 uv;out vec4 o;uniform sampler2D s;uniform vec2 d;uniform float cut;void main(){vec3 c=(texture(s,uv+d*vec2(-.5,-.5)).rgb+texture(s,uv+d*vec2(.5,-.5)).rgb+texture(s,uv+d*vec2(-.5,.5)).rgb+texture(s,uv+d*vec2(.5,.5)).rgb)*.25;float l=max(c.r,max(c.g,c.b));o=vec4(min(c*smoothstep(cut,cut+.45,l+.0001),vec3(6.)),1.);}";
  var BLUR = HEAD + "in vec2 uv;out vec4 o;uniform sampler2D s;uniform vec2 d;void main(){vec3 c=texture(s,uv).rgb*.227;c+=(texture(s,uv+d*1.385).rgb+texture(s,uv-d*1.385).rgb)*.316;c+=(texture(s,uv+d*3.231).rgb+texture(s,uv-d*3.231).rgb)*.0703;o=vec4(c,1.);}";
  var FINAL = HEAD + "in vec2 uv;out vec4 o;uniform sampler2D s,b1,b2,b3;uniform float t,asp,flash;uniform vec2 jolt;" +
    "void main(){vec2 u=uv+jolt,k=(uv-.5)*length(jolt)*.6;vec3 c=vec3(texture(s,u+k).r,texture(s,u).g,texture(s,u-k).b)+texture(b1,u).rgb*.26+texture(b2,u).rgb*.30+texture(b3,u).rgb*.36;" +
    "float m=max(max(c.r,max(c.g,c.b)),1e-4);c*=(1.-exp(-m*1.18))/m*1.02;c=mix(c,vec3(1.,.985,.95),smoothstep(1.6,7.,m)*.85);vec2 v=(uv-.5)*vec2(min(asp,1.4),1.);c*=1.-.62*(1.-clamp(flash*1.4,0.,1.))*smoothstep(.32,1.05,length(v)*1.25);" +
    "c=pow(c,vec3(.94));float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+t*7.)*43758.5453);c+=(g-.5)*.018;o=vec4(c,1.);}";

  function Engine(canvas) {
    var gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" });
    if (!gl) return null;
    var hdr = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"); gl.getExtension("OES_texture_float_linear");
    var phone = Math.min(screen.width, screen.height) < 600, count = phone ? 20000 : 44000, trails = phone ? 5000 : 12000, W = 0, H = 0, asp = 1, tn = 1, tex = {};

    function shader(k, src) { var s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    function program(v, f) { var p = gl.createProgram(); p.v = shader(gl.VERTEX_SHADER, v); p.f = shader(gl.FRAGMENT_SHADER, f); gl.attachShader(p, p.v); gl.attachShader(p, p.f); gl.linkProgram(p); return p; }
    var P = { gas: program(QUAD, GAS), back: program(QUAD, BACK), dust: program(DUST, DOT), line: program(LINE, FLAT), spark: program(SPARK, FLAT), glow: program(CARD, SOFT), rock: program(CARD, STONE), ball: program(BALL, EARTH), half: program(QUAD, HALF), blur: program(QUAD, BLUR), fin: program(QUAD, FINAL) };
    var parallel = gl.getExtension("KHR_parallel_shader_compile");
    this.ready = function () { return !parallel || Object.keys(P).every(function (k) { return gl.getProgramParameter(P[k], parallel.COMPLETION_STATUS_KHR); }); };
    this.check = function () {
      return Object.keys(P).every(function (k) {
        var p = P[k]; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn("intro " + k, gl.getProgramInfoLog(p), gl.getShaderInfoLog(p.v), gl.getShaderInfoLog(p.f)); return false; }
        p.u = {}; for (var i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { var a = gl.getActiveUniform(p, i), nm = a.name.replace("[0]", ""); p.u[nm] = [gl.getUniformLocation(p, a.name), a.type]; }
        return true;
      });
    };
    function set(p, o) {
      gl.useProgram(p); var unit = 0;
      Object.keys(p.u).forEach(function (k) {
        var l = p.u[k][0], v = o[k], y = p.u[k][1]; if (v === undefined) return;
        if (y === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v.t); gl.uniform1i(l, unit++); }
        else if (y === gl.FLOAT) gl.uniform1f(l, v); else if (y === gl.FLOAT_VEC2) gl.uniform2fv(l, v); else if (y === gl.FLOAT_VEC3) gl.uniform3fv(l, v); else if (y === gl.FLOAT_VEC4) gl.uniform4fv(l, v); else gl.uniformMatrix4fv(l, false, v);
      });
    }

    function mesh(p, arrays, usage) {
      var m = { vao: gl.createVertexArray(), buf: {} }; gl.bindVertexArray(m.vao);
      arrays.forEach(function (d) { var b = gl.createBuffer(), l = gl.getAttribLocation(p, d[0]); m.buf[d[0]] = b; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d[2], usage || gl.STATIC_DRAW); if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, d[1], gl.FLOAT, false, 0, 0); if (d[3]) gl.vertexAttribDivisor(l, 1); } });
      gl.bindVertexArray(null); return m;
    }
    var r = rng(20261230), i, j, A = new Float32Array(count * 4), B = new Float32Array(count * 4);
    for (i = 0; i < count * 4; i++) { A[i] = r(); B[i] = r(); }
    var LA = new Float32Array(trails * 8), LB = new Float32Array(trails * 8), LE = new Float32Array(trails * 2);
    for (i = 0; i < trails; i++) for (j = 0; j < 2; j++) { LA.set(A.subarray(i * 4, i * 4 + 4), (i * 2 + j) * 4); LB.set(B.subarray(i * 4, i * 4 + 4), (i * 2 + j) * 4); LE[i * 2 + j] = j; }

    var CRASH = [[2.1, -.42, .30, 7.6, .5], [2.36, .46, -.02, 6, .52], [2.62, -.16, .10, 4.4, .6], [2.9, .62, .42, 8.5, .5], [3.08, -.66, -.10, 6.4, .5], [3.36, .26, -.34, 6.2, .42], [3.58, -.34, .44, 9, .5], [3.8, .60, .12, 7.4, .4]];
    var IMPACT = [[5.18, [-.62, .42, .66]], [5.42, [.5, .55, .67]], [5.66, [.1, -.5, .86]], [5.88, [-.42, -.12, .9]], [6.1, [.58, .02, .81]], [6.32, [-.1, .52, .85]]];
    var flying = CRASH.map(function (c) {
      var a = r() * 1.2 - .6 + (r() < .5 ? 0 : Math.PI), v = 1.9 + r() * .8, bits = [];
      for (var n = 0; n < 24; n++) { var q = r() * TAU, z = r() * 2 - 1, w = Math.sqrt(1 - z * z), big = n < 5, sp = c[4] * (big ? .9 + r() * 1.1 : 1.6 + r() * 3.4); bits.push([[w * Math.cos(q) * sp, z * sp * .8, w * Math.sin(q) * sp], big ? .2 + r() * .24 : .03 + r() * r() * .13, r(), r() * TAU, (r() - .5) * (big ? 3 : 8), big ? 1.5 : 3.4]); }
      return { t: c[0], at: c, p: [0, 0, 0], d: [0, 0, 0], a: a, s: c[4], v: v, e: [r(), r()], w: [(r() - .5) * 3, (r() - .5) * 3], bits: bits };
    });
    var tiny = []; for (i = 0; i < 34; i++) tiny.push([1.75 + r() * 2.2, r() * TAU, 1.6 + r() * 3.6, (r() - .5) * 1.6, .35 + r() * .5]);
    var SA = [], SB = [], SE = [];
    function burst(t, p, n, speed, away) {
      for (var i = 0; i < n; i++) {
        var q = r() * TAU, z = r() * 2 - 1, w = Math.sqrt(1 - z * z), sp = speed * (.25 + r() * r() * 1.3), d = [w * Math.cos(q), z, w * Math.sin(q)];
        if (away && d[0] * away[0] + d[1] * away[1] + d[2] * away[2] < 0) d = d.map(function (x) { return -x; });
        for (var e = 0; e < 2; e++) { SA.push(p[0], p[1], p[2], t); SB.push(d[0] * sp, d[1] * sp, d[2] * sp); SE.push(e); }
      }
    }
    function aim() {
      SA.length = SB.length = SE.length = 0;
      flying.forEach(function (c) {
        var v = view(c.t), x = c.at[1] * asp * tn * c.at[3], y = c.at[2] * tn * c.at[3], m = Math.cos(c.a), n = Math.sin(c.a);
        for (var i = 0; i < 3; i++) { c.p[i] = v.ro[i] + v.ax[i] * x + v.ay[i] * y + v.az[i] * c.at[3]; c.d[i] = v.ax[i] * m + v.ay[i] * n + v.az[i] * .25; }
        burst(c.t, c.p, phone ? 110 : 190, 3.2 * c.s + .6);
      });
      gl.bindVertexArray(M.spark.vao); [["a", SA], ["b", SB], ["e", SE]].forEach(function (d) { if (M.spark.buf[d[0]]) { gl.bindBuffer(gl.ARRAY_BUFFER, M.spark.buf[d[0]]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d[1]), gl.DYNAMIC_DRAW); } }); gl.bindVertexArray(null);
    }

    var SQUARE = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    var M = {
      quad: mesh(P.gas, [["q", 2, new Float32Array([-1, -1, 3, -1, -1, 3])]]),
      box: mesh(P.ball, [["q", 2, SQUARE]]),
      dust: mesh(P.dust, [["a", 4, A], ["b", 4, B]]), line: mesh(P.line, [["a", 4, LA], ["b", 4, LB], ["e", 1, LE]]),
      spark: mesh(P.spark, [["a", 4, new Float32Array(SA)], ["b", 3, new Float32Array(SB)], ["e", 1, new Float32Array(SE)]]),
      glow: mesh(P.glow, [["q", 2, SQUARE], ["a", 4, new Float32Array(256), 1], ["b", 4, new Float32Array(256), 1]], gl.DYNAMIC_DRAW), rock: mesh(P.rock, [["q", 2, SQUARE], ["a", 4, new Float32Array(1024), 1], ["b", 4, new Float32Array(1024), 1]], gl.DYNAMIC_DRAW)
    };

    function target(k, w, h) {
      var o = tex[k] || (tex[k] = { t: gl.createTexture(), f: gl.createFramebuffer() }); o.w = w = Math.max(2, w | 0); o.h = h = Math.max(2, h | 0);
      gl.bindTexture(gl.TEXTURE_2D, o.t);
      if (hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
      gl.bindFramebuffer(gl.FRAMEBUFFER, o.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, o.t, 0);
      if (hdr && gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) { hdr = null; target(k, w, h); }
    }
    this.size = function (w, h, quality) {
      var d = Math.min(window.devicePixelRatio || 1, phone ? 2 : 1.5), k = Math.min(d, Math.sqrt((phone ? 1.1e6 : 2.2e6) / (w * h))) * quality;
      canvas.width = W = Math.max(2, Math.round(w * k)); canvas.height = H = Math.max(2, Math.round(h * k)); asp = W / H; tn = .47 * Math.max(1, .92 / asp);
      target("main", W, H); target("gas", W / 3, H / 3);
      for (var i = 1; i < 4; i++) { target("b" + i, W / (2 << i), H / (2 << i)); target("c" + i, W / (2 << i), H / (2 << i)); }
      aim();
    };
    function into(o) { gl.bindFramebuffer(gl.FRAMEBUFFER, o ? o.f : null); gl.viewport(0, 0, o ? o.w : W, o ? o.h : H); }
    function full(p, o) { set(p, o); gl.bindVertexArray(M.quad.vao); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function cards(m, p, u, a, b) { if (!a.length) return; set(p, u); gl.bindVertexArray(m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, m.buf.a); gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(a)); gl.bindBuffer(gl.ARRAY_BUFFER, m.buf.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(b)); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, a.length / 4); }

    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function unit(a) { var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

    function view(t) {
      var th = 1.02 + .13 * (t - 5), E = [Math.cos(th) * ORBIT, 0, Math.sin(th) * ORBIT], dive = ss(4.55, 5.9, t);
      var dist = keys([[0, 8.6], [BANG, 7.6], [1.7, 12.2], [3.2, 10.2], [4.6, 9.2], [5.95, 1.75], [END, .62]], t), el = keys([[0, .3], [1.3, .34], [2.7, .74], [3.7, .98], [4.9, .46], [6, .13]], t), az = mix(th - 1.35 + .1 * (t - 4), th + .52, ss(3.8, 5.9, t));
      if (asp < 1) dist *= mix(1, .82, ss(1.7, 3, t) * (1 - dive));
      var look = [E[0] * dive, E[1] * dive, E[2] * dive], ro = [look[0] + dist * Math.cos(el) * Math.cos(az), look[1] + dist * Math.sin(el), look[2] + dist * Math.cos(el) * Math.sin(az)];
      var az3 = unit(sub(look, ro)), ax = unit(cross(az3, [0, 1, 0])), ay = cross(ax, az3), wide = asp > 1.3 ? .14 * dive * tn * asp : 0;
      az3 = unit([az3[0] - ax[0] * wide, az3[1] - ax[1] * wide, az3[2] - ax[2] * wide]); ax = unit(cross(az3, [0, 1, 0])); ay = cross(ax, az3);
      return { E: E, dive: dive, ro: ro, ax: ax, ay: ay, az: az3, dist: dist };
    }
    this.draw = function (t) {
      var v = view(t), E = v.E, ro = v.ro, ax = v.ax, ay = v.ay, az3 = v.az, dist = v.dist, dive = v.dive;
      var fx = 1 / (tn * asp), fy = 1 / tn, n = .05, f = 80, zz = -(f + n) / (f - n), wz = -2 * f * n / (f - n), d3 = [dot(ax, ro), dot(ay, ro), dot(az3, ro)];
      var vp = new Float32Array([ax[0] * fx, ay[0] * fy, -az3[0] * zz, az3[0], ax[1] * fx, ay[1] * fy, -az3[1] * zz, az3[1], ax[2] * fx, ay[2] * fy, -az3[2] * zz, az3[2], -d3[0] * fx, -d3[1] * fy, d3[2] * zz + wz, -d3[2]]);
      function proj(p) { var q = sub(p, ro), w = dot(q, az3); return [dot(q, ax) / (w * tn), dot(q, ay) / (w * tn), w]; }
      var c = proj([0, 0, 0]), c0 = [c[0], c[1]], px = H / tn, s = t - BANG, flash = s < 0 ? 0 : 1.7 * Math.exp(-s * 5.2) * ss(0, .03, s) + .5 * Math.exp(-s * 2.2) * ss(0, .06, s);
      var grown = ss(SUN - .2, SUN + .25, t), rs = .13 * ss(2.3, 3.9, t) + .11 * grown + .13 * Math.exp(-Math.pow((t - SUN - .15) * 4.5, 2)), sun = c[2] > .2 && t > 2.3 ? [c[0], c[1], rs / (c[2] * tn)] : [0, 0, 0];
      flash += .22 * Math.exp(-Math.pow((t - SUN - .1) * 5.5, 2));
      var cam = { t: t, asp: asp, tn: tn, ro: ro, ax: ax, ay: ay, az: az3, c0: c0, vp: vp, px: px, E: E, dt: s < 1.6 ? .055 : .05, flash: flash, kin: grown, sun: sun, gas: tex.gas };

      gl.disable(gl.BLEND); into(tex.gas); full(P.gas, cam); into(tex.main); full(P.back, cam);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      var glow = [], tone = [], rock = [], spot = [], form = [], earth = proj(E), size = SIZE * Math.pow(ss(4.75, 6.05, t), .62) + .002, i;
      if (s > 0) {
        set(P.line, cam); gl.bindVertexArray(M.line.vao); gl.drawArrays(gl.LINES, 0, trails * 2);
        set(P.dust, cam); gl.bindVertexArray(M.dust.vao); gl.drawArrays(gl.POINTS, 0, count);
      }
      function lamp(p) { var a = proj(p), l = grown > .3 ? [c[0] - a[0], c[1] - a[1]] : [.6, .8]; return Math.atan2(l[1], l[0]); }
      function stone(p, size, seed, spin, heat) { rock.push([proj(p)[2], p[0], p[1], p[2], size, seed, spin, lamp(p), heat]); }
      flying.forEach(function (c) {
        var u = t - c.t, come = ss(-.85, -.45, u);
        if (u < 0 && u > -.85) [1, -1].forEach(function (g, n) {
          var o = -u * c.v + c.s * (n ? .62 : .72); stone([0, 1, 2].map(function (m) { return c.p[m] - g * c.d[m] * o; }), c.s * (n ? .82 : 1) * come, c.e[n], c.w[n] * u + n, 0);
        });
        if (u >= 0 && u < 2.4) {
          glow.push(c.p[0], c.p[1], c.p[2], c.s * (3 + 5 * ss(0, .35, u))); tone.push(1, .70, .36, Math.exp(-u * 5.5) * 1.3);
          var fade = (1 - ss(.7, 2.2, u)) * (1 - ss(4.05, 4.75, t)), a = .5 * u * u * .3, m = Math.cos(a), n = Math.sin(a);
          c.bits.forEach(function (b) { var e = (1 - Math.exp(-b[5] * u)) / 1.2, x = c.p[0] + b[0][0] * e, z = c.p[2] + b[0][2] * e; stone([x * m - z * n, c.p[1] + b[0][1] * e, x * n + z * m], c.s * b[1] * 1.5 * fade, b[2], b[3] + b[4] * u, Math.exp(-u * b[5])); });
        }
      });
      tiny.forEach(function (c) { var u = t - c[0]; if (u < 0 || u > .5) return; var a = c[1] + .16 * t * t; glow.push(Math.cos(a) * c[2], c[3], Math.sin(a) * c[2], c[4]); tone.push(1, .72, .46, Math.exp(-u * 11) * 1.3); });
      rock.sort(function (a, b) { return b[0] - a[0]; });
      rock.forEach(function (x) { spot.push(x[1], x[2], x[3], x[4]); form.push(x[5], x[6], x[7], x[8]); });
      var over = [], oform = [];
      function world(v) { return [0, 1, 2].map(function (m) { return ax[m] * v[0] + ay[m] * v[1] - az3[m] * v[2]; }); }
      IMPACT.forEach(function (h, n) {
        var u = t - h[0]; if (u < 0 && u > -.62) { var o = world([h[1][0] * 2.4 + (n % 2 ? .8 : -.9), h[1][1] * 2 + .7, h[1][2] * 1.5]), w = world(h[1]), k = -u, p = [0, 1, 2].map(function (m) { return E[m] + w[m] * size + o[m] * k * 1.25; }); over.push(p[0], p[1], p[2], (.045 + .02 * (n % 3)) * ss(-.62, -.4, u)); oform.push(n * .17, t * 3 + n, lamp(p), .5); glow.push(p[0], p[1], p[2], .3); tone.push(1, .5, .18, .35); }
        if (u >= 0 && u < .7) { var v = world(h[1]); glow.push(E[0] + v[0] * size, E[1] + v[1] * size, E[2] + v[2] * size, 1.1 * size * (1.4 + 2 * u)); tone.push(1, .78, .45, Math.exp(-u * 6) * 1.1); }
      });
      cards(M.glow, P.glow, cam, glow.slice(-256), tone.slice(-256));
      if (s > 0) { set(P.spark, cam); gl.bindVertexArray(M.spark.vao); gl.drawArrays(gl.LINES, 0, SE.length); }
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      cards(M.rock, P.rock, cam, spot.slice(-1024), form.slice(-1024));
      if (t > 4.75 && earth[2] > .1) {
        var L = unit([(c[0] - earth[0]) || -1, .32, .55 + .3 * (1 - dive)]), rad = size / Math.sqrt(Math.max(earth[2] * earth[2] - size * size, .01)) / tn, hit = new Float32Array(24);
        IMPACT.forEach(function (h, n) { hit.set(unit(h[1]), n * 4); hit[n * 4 + 3] = h[0]; });
        set(P.ball, { t: t, melt: 1 - .97 * ss(4.95, 6.35, t), grow: ss(4.75, 5.3, t), L: L, hit: hit, box: [earth[0] / asp, earth[1], rad / asp, rad] });
        gl.uniform4fv(P.ball.u.hit[0], hit); gl.bindVertexArray(M.box.vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        cards(M.rock, P.rock, cam, over, oform);
      }
      gl.disable(gl.BLEND);
      var from = tex.main;
      for (i = 1; i < 4; i++) {
        var a = tex["b" + i], b = tex["c" + i]; into(a); full(P.half, { s: from, d: [1 / a.w, 1 / a.h], cut: i === 1 ? .42 : 0 });
        into(b); full(P.blur, { s: a, d: [1 / a.w, 0] }); into(a); full(P.blur, { s: b, d: [0, 1 / a.h] }); from = a;
      }
      var sh = s > 0 ? .022 * Math.exp(-s * 3.4) : .0016 * ss(.1, BANG, t); flying.forEach(function (c) { var u = t - c.t; if (u > 0) sh += .004 * c.s * Math.exp(-u * 9); });
      into(null); full(P.fin, { s: tex.main, b1: tex.b1, b2: tex.b2, b3: tex.b3, t: t, asp: asp, flash: flash, jolt: [sh * Math.sin(t * 71), sh * Math.cos(t * 83)] });
    };
    this.time = function (t) { var a = performance.now(); this.draw(t); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); return performance.now() - a; };
    this.lost = function () { return gl.isContextLost(); };
    this.free = function () { var x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); };
  }

  var SAY = [[BANG, "Vụ nổ lớn (Big Bang)", "The Big Bang"], [1.85, "Bụi vũ trụ va vào nhau", "Cosmic dust collides"], [SUN, "Mặt Trời bừng sáng", "The Sun lights up"], [5.1, "Trái Đất hình thành", "Earth forms"]];
  function age(t) { return keys([[BANG + .75, 13.8], [SUN, 4.6], [5.5, 4.54]], t); }

  function play(o) {
    if (busy) return busy;
    o = o || {};
    var h = Chem.ui.h, canvas = document.createElement("canvas"), eng = null;
    try { eng = new Engine(canvas); if (!eng.draw) eng = null; } catch (e) { eng = null; }
    if (!eng) { root.classList.remove("intro-wait"); return null; }
    var num = h("b"), say = h("p", { "aria-live": "polite" }), skip = h("button.intro-skip", { type: "button", html: T("Bỏ qua", "Skip") + ' <span aria-hidden="true">›</span>', on: { click: function () { finish(); } } });
    var el = h("div.intro", { role: "dialog", "aria-modal": "true", tabindex: "-1", "aria-label": T("Cảnh mở đầu: từ Big Bang tới Trái Đất", "Opening: from the Big Bang to Earth") }, [canvas, h("div.intro-age", {}, [h("div", {}, [num, h("span", { text: T("tỉ năm trước", "billion years ago") })]), say]), skip]);
    var t = 0, prev = 0, raf = 0, going = false, over = false, quality = 1, slow = 0, seen = 0, said = -1, started = performance.now(), back = document.activeElement, bar = document.querySelector("meta[name=theme-color]"), tint = bar && bar.content, hidden = [].filter.call(document.body.children, function (x) { return !/^(SCRIPT|STYLE)$/.test(x.tagName); });

    function fit() { eng.size(el.clientWidth || innerWidth, el.clientHeight || innerHeight, quality); }
    function text() {
      var n = age(t).toFixed(2), i = -1; SAY.forEach(function (x, j) { if (t >= x[0]) i = j; });
      num.textContent = Chem.isEN() ? n : n.replace(".", ","); el.classList.toggle("counting", t >= BANG + .25);
      if (i !== said) { said = i; if (i >= 0) { say.textContent = T(SAY[i][1], SAY[i][2]); say.classList.remove("on"); void say.offsetWidth; say.classList.add("on"); } }
    }
    function finish() {
      if (over) return; if (!going) return end(); over = true; if (bar) bar.content = tint;
      hidden.forEach(function (x) { x.inert = false; }); root.classList.remove("intro-run"); Chem.Timeline.hold = false;
      el.classList.add("leaving"); setTimeout(end, OUT * 1000 + 60);
    }
    function end() {
      if (!busy) return; busy = null; over = true; cancelAnimationFrame(raf); window.removeEventListener("resize", fit); document.removeEventListener("keydown", key, true);
      if (bar) bar.content = tint; hidden.forEach(function (x) { x.inert = false; }); root.classList.remove("intro-run", "intro-wait"); Chem.Timeline.hold = false; el.remove(); eng.free();
      if (back && back.isConnected && back.focus) back.focus({ preventScroll: true }); if (o.done) o.done();
    }
    function key(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); finish(); } }
    function frame(now) {
      raf = 0; if (!busy) return; if (eng.lost()) return end();
      if (!going) {
        if (document.hidden || (!eng.ready() && now - started < 4000)) { raf = requestAnimationFrame(frame); return; }
        if (!eng.check()) return end();
        quality = .5; fit(); eng.time(3.6); eng.time(6.4); var ms = Math.max(eng.time(3.6), eng.time(6.4) * .8);
        if (!o.replay) Chem.store.setting("introDay", today());
        if (ms > 330 && !o.replay) return end();
        quality = Math.min(1, .5 * Math.sqrt(14 / ms)); if (quality < .5) quality = Math.max(.3, Math.min(.5, .5 * Math.sqrt(30 / ms))); fit(); eng.draw(0); going = true; if (o.replay) { var tl = document.querySelector(".tl"); if (tl) tl.go(0, true); }
        el.classList.add("on"); root.classList.add("intro-run"); root.classList.remove("intro-wait"); Chem.Timeline.hold = true;
      } else {
        var dt = now - prev; seen++;
        if (seen > 3 && dt < 1000) { slow = slow * .88 + dt * .12; if (slow > 30 && quality > .31 && seen % 10 === 0) { quality = Math.max(.3, quality * .75); slow = 18; fit(); } }
        t += Math.min(dt, 60) / 1000;
      }
      prev = now; text(); eng.draw(Math.min(t, END + .3)); if (t >= END - OUT * .72) finish(); raf = requestAnimationFrame(frame);
    }

    if (bar) bar.content = "#000000"; hidden.forEach(function (x) { x.inert = true; }); document.body.appendChild(el); window.addEventListener("resize", fit); document.addEventListener("keydown", key, true); el.focus({ preventScroll: true });
    busy = { el: el, skip: finish, at: function (x) { cancelAnimationFrame(raf); if (!going) { if (!eng.check()) return false; fit(); going = true; el.classList.add("on"); root.classList.remove("intro-wait"); } t = x; text(); eng.draw(x); return true; }, eng: eng };
    if (!o.paused) raf = requestAnimationFrame(frame);
    return busy;
  }

  Chem.intro = { play: play, on: function () { return !!busy; }, start: function () { if (root.classList.contains("intro-wait")) requestAnimationFrame(function () { play(); }); } };
})();
