import{mkdirSync as k,readdirSync as d,readFileSync as f,writeFileSync as w}from'node:fs';
let CV,H;
const e=c=>({e:c}),E=v=>v?.e,V='#VALUE!',N='#NUM!',A='#N/A',B='#DIV/0!',F=x=>isFinite(x)?x:e(N),W=v=>E(v)?v:Math.trunc(v),R=v=>({number:0,string:1})[typeof v]??2,TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]{1,2}|[-+*/^&%(),]))/y;
function cx(v,k){if(E(v))return v;if(v===null)return[0,'',0][k];const r=R(v);if(r===0)return[v,v===0?'0':''+ +v.toPrecision(15),v!==0][k];if(r===1){if(k===0){const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m===null?e(V):+m[1]/(m[2]?100:1)}if(k===1)return v;return{'TRUE':1,'FALSE':0}[v.toUpperCase()]??e(V)}return[v?1:0,v?'TRUE':'FALSE',v][k]}
function od(a,b){const nz=(v,o)=>v===null?[0,'',!1][R(o)]:v;a=nz(a,b);b=nz(b,a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0}
function bn(o,a,b){const k=['=','<>','<','>','<=','>='].indexOf(o);if(k>=0){if(E(a))return a;if(E(b))return b;const p=od(a,b);return[!p,!!p,p<0,p>0,p<=0,p>=0][k]}if(o==='&'){const s=cx(a,1),t=cx(b,1);return E(s)?s:E(t)?t:s+t}const x=cx(a,0),y=cx(b,0);if(E(x))return x;if(E(y))return y;if(o==='/')return y===0?e(B):F(x/y);if(o==='^'){if(!x)return y?y<0?e(B):0:e(N);const p=x**y;return p!==p?e(N):F(p)}return F({'+':x+y,'-':x-y,'*':x*y}[o])}
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)],L={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ps(s,dep){let i=0,cur;const nx=()=>{if(!s.slice(i).trim())return undefined;TR.lastIndex=i;const m=TR.exec(s);if(m===null)throw 0;i=TR.lastIndex;const j=m.findIndex((v,k)=>k&&v!=null);return[()=>['v',+m[1]],()=>['v',m[2].slice(1,-1).replaceAll('""','"')],()=>['r',m[3].replaceAll('$','')],()=>['w',m[4].toUpperCase()],()=>['o',m[5]]][j-1]()},is=v=>cur?.[0]==='o'&&cur[1]===v,av=()=>{const x=cur;return cur=nx(),x},ex=v=>{if(!is(v))throw 0;av()},pr=()=>{const x=av();if(x===undefined)throw 0;if(x[0]==='v')return()=>x[1];if(x[0]==='r'){const p=x[1].split(':'),a=co(p[0]),b=co(p[1]||p[0]),q=[a[0],a[1],b[0],b[1]];dep.push(q);const f=p.length===1?()=>CV(a[0],a[1]):()=>e(V);f.r=q;return f}if(x[0]==='w'){if(is('(')){av();const A=[];if(!is(')')){A.push(P(1));while(is(',')){av();A.push(P(1))}}ex(')');const n=x[1];return()=>{const f=H[n];return f?f(A):e('#NAME?')}}if(x[1]==='TRUE'|x[1]==='FALSE')return()=>x[1]==='TRUE';return()=>e('#NAME?')}if(x[1]==='('){const q=P(1);ex(')');return q}throw 0},P=p=>{let a;if(is('-')|is('+')){const o=av()[1];const q=P(6);a=()=>{const x=cx(q(),0);return E(x)?x:o==='-'?-x:x}}else a=pr();while(is('%')){av();const q=a;a=()=>{const x=cx(q(),0);return E(x)?x:x/100}}while(cur?.[0]==='o'&&L[cur[1]]>=p){const o=cur[1];av();const q=a,r=P(L[o]+1);a=()=>bn(o,q(),r())}return a};cur=nx();const r=P(1);if(cur)throw 0;return r}
function wb(x){
const C={},M=[];
for(const l of x.trimEnd().split('\n')){const p=l.split('\t'),f=p[0],s=p[1],d=[],g=co(f),o={q:s[0]==='=',c:g[0],r:g[1],f,d};if(o.q){o.a=ps(s.slice(1),d);M.push(o)}else o.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C[o.r*32+o.c]=o}
for(const o of M){const v=new Set([o]),h=[o];let y=0;z:while(h.length){const w=h.pop();for(const n of w.d)for(const d of M)if(d.c>=n[0]&&d.c<=n[2]&&d.r>=n[1]&&d.r<=n[3]){if(d===o){y=1;break z}if(!v.has(d)){v.add(d);h.push(d)}}}o.k=y}
const cv=(c,r)=>{const o=C[r*32+c];if(o===undefined)return null;if(!o.q)return o.v;if(o.k)return e('#CIRC!');if(o.v===undefined)o.v=o.a()??0;return o.v};
CV=cv;
const cs=(q,w)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(w?q[0]:q[2]);c++)o.push(cv(c,r));return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||E(x)||E(v)||R(x)!==R(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const each=(a,f,s)=>{for(const x of a){const q=x.r;if(q!==undefined){for(const v of cs(q)){if(E(v))if(!s)return v;R(v)===0&&f(v)}}else{const n=cx(x(),0);if(E(n)){if(!s)return n}else f(n)}}};
const sd=(a,l)=>{const t=cx(a[0](),1);if(E(t))return t;const n=a.length===2?wn(a[1]):1;if(E(n))return n;if(n<0)return e(V);return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!==1)return e(V);let n=cx(a[0](),0);if(E(n))return n;n=W(n);if(n<61|n>2958465)return e(N);const d=new Date((n-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k===1)};
const wn=x=>W(cx(x(),0));
const D=(n,l,h,f)=>{H[n]=a=>a.length<l|a.length>h?e(V):f(a)};
H={
SUM:a=>{let s=0;const r=each(a,v=>s+=v);return r??F(s)},
AVERAGE:a=>{let s=0,n=0;const r=each(a,v=>{s+=v;n++});return r??(n?F(s/n):e(B))},
MIN:a=>{let m;const r=each(a,v=>m=Math.min(m??1/0,v));return r??(m??0)},
MAX:a=>{let m;const r=each(a,v=>m=Math.max(m??-1/0,v));return r??(m??0)},
COUNT:a=>{let n=0;each(a,()=>n++,1);return n},
CONCAT:a=>{let s='';for(const x of a){const q=x.r;for(const v of q!==undefined?cs(q):[x()]){const t=cx(v,1);if(E(t))return t;s+=t}}return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
D('LEFT',1,2,a=>sd(a,1));
D('RIGHT',1,2,a=>sd(a,0));
D('IF',2,3,a=>{const c=cx(a[0](),2);if(E(c))return c;return c?a[1]():a.length===3?a[2]():0});
D('VLOOKUP',3,4,a=>{const v=a[0]();if(E(v))return v;if(v===null)return e(A);const q=a[1].r;if(q===undefined)return e(V);const c=wn(a[2]);if(E(c))return c;const p=a.length===4?cx(a[3](),2):1;if(E(p))return p;if(c<1|c>q[2]-q[0]+1)return e(c<1?V:'#REF!');const k=lk(v,cs(q,1),p?1:0);if(k<0)return e(A);return cv(q[0]+c-1,q[1]+k)});
D('INDEX',2,3,a=>{const q=a[0].r;if(q===undefined)return e(V);let r=wn(a[1]);if(E(r))return r;const c=a.length===3?wn(a[2]):1;if(E(c))return c;if(r<1|c<1|r>q[3]-q[1]+1|c>q[2]-q[0]+1)return e(r<1|c<1?V:'#REF!');return cv(q[0]+c-1,q[1]+r-1)});
D('MATCH',2,3,a=>{const v=a[0]();if(E(v))return v;if(v===null)return e(A);const q=a[1].r;if(q===undefined)return e(V);const x=a.length===3?wn(a[2]):1;if(E(x))return x;const k=lk(v,cs(q),Math.sign(x));return k<0?e(A):k+1});
D('LEN',1,1,a=>{const t=cx(a[0](),1);return E(t)?t:t.length});
D('DATE',3,3,a=>{const p=a.map(wn);for(const v of p)if(E(v))return v;const[y,m,d]=p;if(y<1900|y>9999)return e(N);const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return e(N);return s});
let o='';for(const c of M){const v=cv(c.c,c.r);o+=c.f+'\t'+(E(v)?v.e:R(v)===1?JSON.stringify(v):v===null?0:R(v)===2?v?'TRUE':'FALSE':v||0)+'\n'}return o}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of d(I)){const t=f(I+'/'+id+'/workbook.txt','utf8');k(O+'/'+id,{recursive:!0});w(O+'/'+id+'/values.txt',wb(t))}
