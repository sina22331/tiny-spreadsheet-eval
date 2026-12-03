import s from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],Er=i=>({e:i}),fin=x=>isFinite(x)?x:Er(6);
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(v?.e)throw v;if(typeof v=='boolean')return+v;const m=NT.exec(v);if(!m)throw Er(2);return +m[1]/(m[4]?100:1)};
const T=v=>{if(v?.e)throw v;return typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''};
const B=v=>{if(v?.e)throw v;if(typeof v=='boolean')return v;if(v==null)return false;if(typeof v=='number')return!!v;const s=v.toUpperCase();return{TRUE:true,FALSE:false}[s]??(()=>{throw Er(2)})()};
const ky=v=>typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,v?1:0];
const nz=(v,t)=>v==null?({number:0,string:''}[typeof t]??false):v;
const oc=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=ky(a),y=ky(b);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1])};
const EP=Date.UTC(1899,11,30);
function ps(s){const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,q=[...s.matchAll(R)];let i=0;
const op=v=>q[i]&&q[i][8]===v;
const bin=(n,o)=>()=>{let a=n();for(;q[i]&&o.includes(q[i][8]);)a=['b',q[i++][8],a,n()];return a};
const pr=()=>{const a=q[i++];
if(a[1]||a[2])return['l',a[1]?+a[1]:a[2].slice(1,-1).replace(/""/g,'"')];
if(a[3]){const c=a[3].charCodeAt(0)-64,r=+a[4],d=a[5]?a[5].charCodeAt(0)-64:0,e=+a[6]||0;return a[5]?['R',c<d?c:d,r<e?r:e,c<d?d:c,r<e?e:r]:['r',c,r]}
if(a[7]){const w=a[7].toUpperCase();if(op('(')){const b=[];for(i++;!op(')');i+=op(','))b.push(cm());i++;return['f',w,b]}const t=w=='TRUE';return t||w=='FALSE'?['l',t]:['w',w]}
const b=cm();i++;return b};
const un=()=>(op('-')||op('+')?['n',q[i++][8],un()]:pr());
const pc=()=>{let a=un();for(;op('%');i++)a=['n','%',a];return a};
let cm=pc;for(const o of['^','*/','+-','&','=<> <=> >='])cm=bin(cm,o);
return cm()}
function wb(text){const M={},Fs=[];
for(const l of text.split('\n')){if(!l)continue;const[a,s]=l.split('\t'),c=a[0].charCodeAt()-64,r=+a.slice(1),x={c,r};
if(s[0]=='='){x.a=ps(s.slice(1));x.f=a;Fs.push(x)}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M[r*32+c]=x}
const gv=(c,r)=>{const x=M[r*32+c];if(!x||!x.a)return x?x.v:null;if(x.u)throw Er(7);if(x.v==null){x.u=1;try{x.v=ev(x.a)??0}catch(e){x.v=e}x.u=0}return x.v};
const rt=n=>n[0]=='R'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const cs=(q,w)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(w?q[0]:q[2]);c++)o.push(gv(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rt(n);if(!q)o.push(N(ev(n)));else for(const v of cs(q))if(v?.e)throw v;else if(typeof v=='number')o.push(v)}return o};
const lk=(v,l,t)=>{let g=-1,k=-1;for(const x of l){k++;if(x==null||x?.e||ky(x)[0]!=ky(v)[0])continue;const o=oc(x,v);if(!t){if(!o)return k}else if(t*o>0)break;else g=k}return g};
const W=a=>Math.trunc(N(ev(a)));
const ck=(a,x,y)=>{if(a.length<x|a.length>y)throw Er(2)};
const sm=a=>{const x=nums(a);return[x.reduce((s,v)=>s+v,0),x.length]};
const ex=(a,h)=>{const x=nums(a);return x.length?Math[h?'max':'min'](...x):0};
const sd=(a,l)=>{ck(a,1,2);const t=T(ev(a[0]));let n=a.length==2?W(a[1]):1;if(n<0)return Er(2);return l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{ck(a,1,1);let n=Math.floor(N(ev(a[0])));if(n<61|n>2958465)return Er(6);const D=new Date(EP+n*864e5);return[D.getUTCFullYear(),D.getUTCMonth()+1,D.getUTCDate()][k]};
const VR=(a,x,y)=>{ck(a,x,y);const v=ev(a[0]);if(v?.e)throw v;if(v==null)throw Er(5);const q=rt(a[1]);if(!q)throw Er(2);return[v,q]};
const F={
SUM:a=>fin(sm(a)[0]),
AVERAGE:a=>{const r=sm(a);return r[1]?fin(r[0]/r[1]):Er(1)},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const g of a){const q=rt(g);if(q)for(const v of cs(q))n+=typeof v=='number';else{let v;try{v=ev(g)}catch(e){continue}n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NT.test(v)}}return n},
IF:a=>{ck(a,2,3);const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{const[v,q]=VR(a,3,4);const c=W(a[2])-1,p=a.length==4?B(ev(a[3])):true;if(c<0|c>q[2]-q[0])return Er(c<0?2:3);const k=lk(v,cs(q,1),p?1:0);if(k<0)return Er(5);return gv(q[0]+c,q[1]+k)},
INDEX:a=>{ck(a,2,3);const q=rt(a[0]);if(!q)return Er(2);let r=W(a[1])-1,c=0;if(a.length==3)c=W(a[2])-1;else if(q[1]==q[3]&&q[2]>q[0])c=r,r=0;if(r<0|c<0|r>q[3]-q[1]|c>q[2]-q[0])return Er(r<0|c<0?2:3);return gv(q[0]+c,q[1]+r)},
MATCH:a=>{const[v,q]=VR(a,2,3);const t=a.length==3?W(a[2]):1;if(q[1]-q[3]&&q[0]-q[2])return Er(5);const k=lk(v,cs(q),t);return k<0?Er(5):k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rt(g);for(const v of q?cs(q):[ev(g)])s+=T(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{ck(a,1,1);return T(ev(a[0])).length},
DATE:a=>{ck(a,3,3);const[y,m,d]=a.map(W);if(y<1900|y>9999)return Er(6);const s=(Date.UTC(y,m-1,d)-EP)/864e5;return !(s>=61&&s<=2958465)?Er(6):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{const k=n[0];
if(k=='l')return n[1];
if(k=='r')return gv(n[1],n[2]);
if(k=='R'|k=='w')return Er(k=='R'?2:4);
if(k=='n'){const v=ev(n[2]),o=n[1];if(o==='+')return v;const x=N(v);return o=='%'?x/100:-x}
if(k=='f'){const g=F[n[1]];return g?g(n[2]):Er(4)}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o=='&')return T(a)+T(b);
if('<=>'.includes(o[0])){if(a?.e||b?.e)throw a?.e?a:b;const c=oc(a,b);return o=='='?c==0:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=N(a),y=N(b);
if(o=='^'){if(!x)return y>0?0:y?Er(1):Er(6);return fin(x**y)}
return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):!y?Er(1):fin(x/y)};
const fm=v=>v?.e?EC[v.e-1]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
return Fs.map(x=>x.f+'\t'+fm(gv(x.c,x.r))+'\n').join('')}
for(const id of s.readdirSync(I).sort()){const p=O+'/'+id;s.mkdirSync(p,{recursive:true});s.writeFileSync(p+'/values.txt',wb(s.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
