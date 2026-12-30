/* Phần tính toán thuần: dòng lệnh thu nhỏ và bộ tìm log. Không đụng tới giao diện, chạy được cả trong Node để kiểm. */
(function(goc){
'use strict';
/* ================= DÒNG LỆNH ================= */
function LoiLenh(m){this.message=m}
/* tách câu lệnh thành từ, hiểu nháy đơn, nháy kép, dấu \ và dấu | > */
function tachTu(s){
  var o=[],t='',co=false,i=0,q=null;
  function day(){if(co){o.push({t:t,q:q});t='';co=false;q=null}}
  while(i<s.length){var c=s[i];
    if(c==="'"){var j=s.indexOf("'",i+1);if(j<0)throw new LoiLenh('Thiếu dấu nháy đơn đóng (\').');t+=s.slice(i+1,j);co=true;q="'";i=j+1;continue}
    if(c==='"'){i++;while(i<s.length&&s[i]!=='"'){if(s[i]==='\\'&&/["\\$`]/.test(s[i+1]||'')){i++}t+=s[i++]}if(i>=s.length)throw new LoiLenh('Thiếu dấu nháy kép đóng (").');co=true;q='"';i++;continue}
    if(c==='\\'){if(i+1<s.length){t+=s[i+1];co=true;q='\\'}i+=2;continue}
    if(/\s/.test(c)){day();i++;continue}
    if(c==='|'){day();if(s[i+1]==='|')throw new LoiLenh('Ô này chưa hỗ trợ ||.');o.push({ong:true});i++;continue}
    if(c==='>'||c==='<'||c===';'||c==='&')throw new LoiLenh('Ô này chưa hỗ trợ dấu '+c+'. Dùng | để nối lệnh.');
    t+=c;co=true;i++}
  day();return o}
/* tách cờ kiểu -rn, -k2, -d' ' */
function co(a,don,coGt,ten){var F={},R=[],i,j;
  for(i=0;i<a.length;i++){var x=a[i].t;
    if(x==='--'&&!a[i].q){R=R.concat(a.slice(i+1));break}
    if(x[0]!=='-'||x==='-'||a[i].q==='"'&&x[0]!=='-'){R.push(a[i]);continue}
    if(x.slice(0,2)==='--')throw new LoiLenh(ten+': ô này chỉ hiểu cờ ngắn, ví dụ -i thay cho '+x+'.');
    if(/^-\d+$/.test(x)&&coGt.indexOf('#')>=0){F['#']=x.slice(1);continue}
    for(j=1;j<x.length;j++){var c=x[j];
      if(coGt.indexOf(c)>=0){var v=x.slice(j+1);if(!v){i++;if(i>=a.length)throw new LoiLenh(ten+': cờ -'+c+' cần một giá trị đi kèm.');v=a[i].t}(F[c]=F[c]||[]).push(v);break}
      if(don.indexOf(c)<0)throw new LoiLenh(ten+': không có cờ -'+c+' (hoặc ô này chưa hỗ trợ).');F[c]=true}}
  return {f:F,r:R}}
function dongCua(s){if(s==='')return [];return s.replace(/\n$/,'').split('\n')}
function ghep(L){return L.length?L.join('\n')+'\n':''}
/* regex kiểu grep: mặc định là BRE, -E là ERE */
function rxGrep(p,E,F,i){
  if(F)p=p.replace(/[\\^$.*+?()[\]{}|]/g,'\\$&');
  else{var o='',k=0;while(k<p.length){var c=p[k];
      if(c==='['){var j=k+1;if(p[j]==='^')j++;if(p[j]===']')j++;while(j<p.length&&p[j]!==']'){if(p[j]==='['&&p[j+1]===':')j=p.indexOf(':]',j)+1;j++}if(j>=p.length)throw new LoiLenh('grep: thiếu dấu ] đóng.');
        o+=p.slice(k,j+1).replace(/\\/g,'\\\\').replace(/\[:digit:\]/g,'0-9').replace(/\[:alpha:\]/g,'A-Za-z').replace(/\[:alnum:\]/g,'A-Za-z0-9').replace(/\[:space:\]/g,'\\s').replace(/\[:upper:\]/g,'A-Z').replace(/\[:lower:\]/g,'a-z');k=j+1;continue}
      if(c==='\\'){var n=p[k+1];if(n===undefined)throw new LoiLenh('grep: dấu \\ ở cuối mẫu.');
        if(!E&&/[+?(){}|]/.test(n))o+=n;else if(n==='<'||n==='>')o+='\\b';else o+='\\'+n;k+=2;continue}
      if(!E&&/[+?(){}|]/.test(c)){o+='\\'+c;k++;continue}
      if(!E&&c==='*'&&(k===0||p[k-1]==='^'&&k===1)){o+='\\*';k++;continue}
      o+=c;k++}p=o}
  try{return new RegExp(p,i?'gi':'g')}catch(e){throw new LoiLenh('grep: mẫu tìm chưa hợp lệ.')}}
function so(s){var m=/^\s*(-?\d+(\.\d+)?)/.exec(s);return m?parseFloat(m[1]):0}
function sosanh(a,b){return a<b?-1:a>b?1:0}
function May(files,nha,opt){opt=opt||{};this.F=files;this.nha=nha||'/home/hung';this.cd=this.nha;this.ten=opt.ten||'hung';this.may=opt.may||'laptop';this.lichsu=[]}
May.prototype.duong=function(p){if(p==='~'||p.slice(0,2)==='~/')p=this.nha+p.slice(1);if(p[0]!=='/')p=this.cd+'/'+p;var o=[];p.split('/').forEach(function(x){if(!x||x==='.')return;if(x==='..')o.pop();else o.push(x)});return '/'+o.join('/')};
May.prototype.laTM=function(p){if(p==='/')return true;return Object.keys(this.F).some(function(f){return f.indexOf(p+'/')===0})};
May.prototype.lietke=function(p){var o={},g=p==='/'?'/':p+'/';Object.keys(this.F).forEach(function(f){if(f.indexOf(g)===0){var r=f.slice(g.length),k=r.indexOf('/');o[k<0?r:r.slice(0,k)]=k<0?'f':'d'}});return o};
May.prototype.no=function(tu){/* bung dấu * trong tên file */
  var m=this,o=[];tu.forEach(function(a){if(a.q||!/[*?]/.test(a.t)){o.push(a);return}
    var k=a.t.lastIndexOf('/'),d=k<0?'':a.t.slice(0,k+1),n=k<0?a.t:a.t.slice(k+1),re=new RegExp('^'+n.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\?/g,'.')+'$'),L=Object.keys(m.lietke(m.duong(d||'.'))).filter(function(x){return re.test(x)&&(n[0]==='.'||x[0]!=='.')}).sort();
    if(L.length)L.forEach(function(x){o.push({t:d+x,q:'*'})});else o.push(a)});return o};
May.prototype.doc=function(p,ten){var d=this.duong(p);if(this.F[d]!==undefined){return typeof this.F[d]==='string'?this.F[d]:this.F[d].join('\n')+'\n'}if(this.laTM(d))throw new LoiLenh(ten+': '+p+': đây là thư mục, không phải file.');throw new LoiLenh(ten+': '+p+': không có file này. Gõ ls để xem đang có gì.')};
May.prototype.nguon=function(r,vao,ten){var m=this;if(!r.length){if(vao===null)throw new LoiLenh(ten+': chưa nói đọc file nào.');return [{ten:'',s:vao}]}return r.map(function(a){return {ten:a.t,s:a.t==='-'?vao||'':m.doc(a.t,ten)}})};
var LENH={
  pwd:function(){return this.cd+'\n'},
  whoami:function(){return this.ten+'\n'},
  hostname:function(){return this.may+'\n'},
  echo:function(a){return a.map(function(x){return x.t}).join(' ')+'\n'},
  ls:function(a){var x=co(a,'la1','','ls'),m=this,p=x.r.length?x.r:[{t:'.'}],o='';p.forEach(function(q){var d=m.duong(q.t);if(m.F[d]!==undefined){o+=q.t+'\n';return}if(!m.laTM(d))throw new LoiLenh('ls: '+q.t+': không có file hoặc thư mục này.');
      var L=m.lietke(d),K=Object.keys(L).filter(function(n){return x.f.a||n[0]!=='.'}).sort();if(p.length>1)o+=q.t+':\n';
      o+=ghep(K.map(function(n){if(!x.f.l)return n+(L[n]==='d'?'/':'');var g=d==='/'?'/':d+'/',s=L[n]==='d'?4096:new TextEncoder().encode(m.doc(g+n,'ls')).length;return (L[n]==='d'?'drwxr-xr-x':'-rw-r-----')+' root soc '+('       '+s).slice(-7)+' '+n+(L[n]==='d'?'/':'')}))});return o},
  cd:function(a){var p=a.length?a[0].t:'~',d=this.duong(p);if(this.F[d]!==undefined)throw new LoiLenh('cd: '+p+': đây là file, không phải thư mục.');if(!this.laTM(d))throw new LoiLenh('cd: '+p+': không có thư mục này.');this.cd=d;return ''},
  cat:function(a,v){var x=co(a,'n','','cat'),s=this.nguon(x.r,v,'cat').map(function(z){return z.s}).join('');return x.f.n?ghep(dongCua(s).map(function(l,i){return ('     '+(i+1)).slice(-6)+'\t'+l})):s},
  head:function(a,v){var x=co(a,'','n#','head'),n=+(x.f['#']||(x.f.n||['10']).slice(-1)[0]);if(isNaN(n))throw new LoiLenh('head: số dòng phải là số, ví dụ head -n 5.');return this.nguon(x.r,v,'head').map(function(z){var L=dongCua(z.s);return ghep(n<0?L.slice(0,n):L.slice(0,n))}).join('')},
  tail:function(a,v){var x=co(a,'','n#','tail'),r=String(x.f['#']||(x.f.n||['10']).slice(-1)[0]),n=Math.abs(+r);if(isNaN(n))throw new LoiLenh('tail: số dòng phải là số, ví dụ tail -n 5.');return this.nguon(x.r,v,'tail').map(function(z){var L=dongCua(z.s);return ghep(r[0]==='+'?L.slice(n-1):n?L.slice(-n):[])}).join('')},
  grep:function(a,v){var x=co(a,'ivcnEoFwhH','ABCme','grep'),f=x.f,r=x.r.slice(),p=f.e;if(!p){if(!r.length)throw new LoiLenh('grep: thiếu chữ cần tìm. Ví dụ: grep "Failed" auth.log');p=[r.shift().t]}
    var N=this.nguon(r,v,'grep'),nh=(N.length>1&&!f.h)||f.H,o=[],m=f.m?+f.m[0]:Infinity,A=+((f.A||f.C||['0'])[0]),B=+((f.B||f.C||['0'])[0]);
    var R=p.map(function(q){var z=rxGrep(q,f.E,f.F,f.i);return f.w?new RegExp('(?<![A-Za-z0-9_])(?:'+z.source+')(?![A-Za-z0-9_])',z.flags):z});
    N.forEach(function(z){var L=dongCua(z.s),dem=0,cuoi=-1,tr=nh?z.ten+':':'';
      for(var i=0;i<L.length&&dem<m;i++){var hit=R.some(function(q){q.lastIndex=0;return q.test(L[i])});if(hit===!!f.v)continue;dem++;if(f.c)continue;
        if(f.o){if(!f.v)R.forEach(function(q){q.lastIndex=0;(L[i].match(q)||[]).forEach(function(k){if(k)o.push(tr+(f.n?i+1+':':'')+k)})});continue}
        var tu=Math.max(cuoi+1,i-B),den=Math.min(L.length-1,i+A);if((A||B)&&cuoi>=0&&tu>cuoi+1)o.push('--');
        for(var k=tu;k<=den;k++){var h=R.some(function(q){q.lastIndex=0;return q.test(L[k])})!==!!f.v;if(k>i&&h)break;var d=h?':':'-';o.push((nh?z.ten+d:'')+(f.n?k+1+d:'')+L[k]);cuoi=k}}
      if(f.c)o.push(tr+dem)});return ghep(o)},
  wc:function(a,v){var x=co(a,'lwc','','wc'),f=x.f,all=!f.l&&!f.w&&!f.c,N=this.nguon(x.r,v,'wc'),T=[0,0,0];function d(s){return [(s.match(/\n/g)||[]).length,(s.match(/\S+/g)||[]).length,new TextEncoder().encode(s).length]}
    function in_(k,t){var o=[];if(all||f.l)o.push(k[0]);if(all||f.w)o.push(k[1]);if(all||f.c)o.push(k[2]);return o.join(' ')+(t?' '+t:'')}
    var o=N.map(function(z){var k=d(z.s);k.forEach(function(y,i){T[i]+=y});return in_(k,z.ten)});if(N.length>1)o.push(in_(T,'tổng'));return ghep(o)},
  sort:function(a,v){var x=co(a,'nru','kt','sort'),f=x.f,L=[];this.nguon(x.r,v,'sort').forEach(function(z){L=L.concat(dongCua(z.s))});var kk=f.k&&/^(\d+)(?:,(\d+))?([nr]*)$/.exec(f.k[0]);if(f.k&&!kk)throw new LoiLenh('sort: -k cần số cột, ví dụ -k2.');
    var n=f.n||kk&&/n/.test(kk[3]),r=f.r||kk&&/r/.test(kk[3]);
    function kh(l){if(!kk)return l;var c=f.t?l.split(f.t[0]):l.match(/\s*\S+/g)||[];return c.slice(kk[1]-1,kk[2]?+kk[2]:undefined).join(f.t?f.t[0]:'')}
    function ss(p,q){var a=kh(p),b=kh(q),d=n?so(a)-so(b):sosanh(a,b);return d}
    L=L.map(function(l,i){return [l,i]}).sort(function(p,q){var d=ss(p[0],q[0]);if(d)return r?-d:d;if(!f.u)d=sosanh(p[0],q[0]);return (f.r?-d:d)||p[1]-q[1]}).map(function(z){return z[0]});
    if(f.u)L=L.filter(function(l,i){return !i||ss(L[i-1],l)!==0});return ghep(L)},
  uniq:function(a,v){var x=co(a,'cdu','','uniq'),f=x.f,L=dongCua(this.nguon(x.r,v,'uniq')[0].s),o=[];L.forEach(function(l){var c=o[o.length-1];if(c&&c[1]===l)c[0]++;else o.push([1,l])});
    return ghep(o.filter(function(z){return (!f.d||z[0]>1)&&(!f.u||z[0]===1)}).map(function(z){return f.c?('      '+z[0]).slice(-7)+' '+z[1]:z[1]}))},
  cut:function(a,v){var x=co(a,'s','dfc','cut'),f=x.f,d=f.d?f.d[0]:'\t',ds=(f.f||f.c||[])[0];if(!ds)throw new LoiLenh('cut: phải nói lấy cột nào, ví dụ cut -d" " -f1.');if(d.length!==1)throw new LoiLenh('cut: dấu ngăn cột chỉ được một ký tự.');
    var K=ds.split(',').map(function(p){var m=/^(\d*)(-?)(\d*)$/.exec(p);if(!m||!m[1]&&!m[3])throw new LoiLenh('cut: "'+ds+'" không phải số cột.');return [+(m[1]||1),m[2]?+(m[3]||1e9):+m[1]]});
    function lay(i){return K.some(function(k){return i>=k[0]&&i<=k[1]})}
    return ghep([].concat.apply([],this.nguon(x.r,v,'cut').map(function(z){return dongCua(z.s)})).filter(function(l){return !(f.s&&f.f&&l.indexOf(d)<0)}).map(function(l){if(f.c)return l.split('').filter(function(_,i){return lay(i+1)}).join('');if(l.indexOf(d)<0)return l;return l.split(d).filter(function(_,i){return lay(i+1)}).join(d)}))},
  awk:function(a,v){var x=co(a,'','F','awk'),r=x.r.slice();if(!r.length)throw new LoiLenh("awk: thiếu phần trong nháy đơn, ví dụ awk '{print $1}'.");var p=r.shift().t,m=/^\s*(?:\/((?:[^\/\\]|\\.)*)\/)?\s*(?:\{\s*print\s*([^}]*)\})?\s*$/.exec(p);if(!m||m[1]===undefined&&m[2]===undefined)throw new LoiLenh("awk: ô này chỉ hiểu dạng awk '{print $1, $2}' hoặc awk '/chữ/ {print $1}'.");
    var F=x.f.F?x.f.F[0]:null,re=m[1]!==undefined?rxGrep(m[1],true):null,bt=(m[2]||'').trim(),P=bt?bt.split(/,/).map(function(s){return (s.match(/"[^"]*"|\$\(NF-\d+\)|\$NF|\$\d+|NR|NF|[^\s]+/g)||[]).map(function(t){if(!/^("[^"]*"|\$\(NF-\d+\)|\$NF|\$\d+|NR|NF)$/.test(t))throw new LoiLenh('awk: ô này không hiểu "'+t+'".');return t})}):[['$0']],nr=0;
    return ghep([].concat.apply([],this.nguon(r,v,'awk').map(function(z){return dongCua(z.s)})).map(function(l){nr++;if(re){re.lastIndex=0;if(!re.test(l))return null}var c=F?l.split(F.length>1?rxGrep(F,true):F):l.trim().split(/\s+/).filter(Boolean);return P.map(function(t){return t.map(function(k){if(k[0]==='"')return k.slice(1,-1);if(k==='$0')return l;if(k==='$NF')return c[c.length-1]||'';if(k[1]==='(')return c[c.length-1-k.slice(5,-1)]||'';if(k==='NR')return nr;if(k==='NF')return c.length;return c[k.slice(1)-1]||''}).join('')}).join(' ')}).filter(function(l){return l!==null}))},
  help:function(){return 'Các lệnh dùng được ở đây:\n  ls         xem có file gì\n  cd         đi vào thư mục\n  pwd        đang đứng ở đâu\n  cat        in cả file\n  head tail  in đầu file, cuối file (-n 5)\n  grep       lọc dòng có chữ cần tìm (-i -v -c -n -o -E -A -B)\n  cut awk    lấy ra một cột\n  sort uniq  sắp xếp, gộp dòng trùng (uniq -c để đếm)\n  wc -l      đếm số dòng\n  sha256sum  tính vân tay của file\n  clear      xóa màn hình\nNối lệnh bằng dấu |. Bấm mũi tên lên để gọi lại lệnh cũ, Tab để điền nốt tên file.\n'},
  sha256sum:function(a){var x=co(a,'','','sha256sum'),m=this;if(!x.r.length)throw new LoiLenh('sha256sum: chưa nói file nào.');return ghep(x.r.map(function(q){m.doc(q.t,'sha256sum');return ((window.DL||{}).bam||{})[m.duong(q.t)]+'  '+q.t}))},
  history:function(){return ghep(this.lichsu.map(function(l,i){return ('    '+(i+1)).slice(-5)+'  '+l}))}
};
May.prototype.chay=function(s){
  var ra=null,L=[[]],m=this;s=s.trim();if(!s)return {ra:'',loi:''};this.lichsu.push(s);
  try{tachTu(s).forEach(function(t){if(t.ong)L.push([]);else L[L.length-1].push(t)});
    if(L.some(function(x){return !x.length}))throw new LoiLenh('Dấu | cần có lệnh ở cả hai bên.');
    L.forEach(function(x,i){var t=x[0].t,f=LENH.hasOwnProperty(t)&&LENH[t];if(!f)throw new LoiLenh(/^(sudo|su|rm|mv|cp|chmod|nano|vi|vim|ssh|curl|wget|python3?|bash|sh|man|less|more|find|sed|tr)$/.test(t)?t+': lệnh này có thật trên Linux, nhưng ô tập này không có. Gõ help để xem các lệnh dùng được.':t+': không có lệnh này. Kiểm tra lại chính tả, hoặc gõ help.');
      ra=f.call(m,m.no(x.slice(1)),i?ra:null)})
    return {ra:ra||'',loi:''}}catch(e){if(e instanceof LoiLenh)return {ra:'',loi:e.message};throw e}};
/* ================= TÌM LOG ================= */
/* cú pháp: truong=gia_tri, truong!=..., truong>5, chữ trần, "cụm từ", dấu *, AND OR NOT ( ) */
function LoiTim(m){this.message=m}
function tuTim(s){var o=[],re=/\s*(\(|\)|(?:[A-Za-z_][\w.]*\s*(?:!=|>=|<=|=|>|<)\s*)?(?:"[^"]*"|[^\s()"]+))/y,m;s=s.replace(/\s+$/,'');re.lastIndex=0;
  while(re.lastIndex<s.length){var v=re.lastIndex;m=re.exec(s);if(!m)throw new LoiTim(s.slice(v).indexOf('"')>=0?'Thiếu dấu nháy kép đóng (").':'Không hiểu đoạn: '+s.slice(v));o.push(m[1])}return o}
function mau(v){return new RegExp('^'+v.replace(/[.+^${}()|[\]\\?]/g,'\\$&').replace(/\*/g,'.*')+'$','i')}
function dichTim(s,truong){
  var T=tuTim(s),p=0;if(!T.length)return function(){return true};
  function hoac(){var a=va();while(p<T.length&&/^or$/i.test(T[p])){p++;a=(function(x,y){return function(e){return x(e)||y(e)}})(a,va())}return a}
  function va(){var a=khong();while(p<T.length&&!/^or$/i.test(T[p])&&T[p]!==')'){if(/^and$/i.test(T[p]))p++;a=(function(x,y){return function(e){return x(e)&&y(e)}})(a,khong())}return a}
  function khong(){if(p>=T.length)throw new LoiTim('Câu tìm bị cụt ở cuối, thiếu điều kiện.');if(/^not$/i.test(T[p])){p++;var a=khong();return function(e){return !a(e)}}
    if(T[p]==='('){p++;var b=hoac();if(T[p]!==')')throw new LoiTim('Thiếu dấu ) đóng.');p++;return b}
    if(T[p]===')'||/^(and|or)$/i.test(T[p]))throw new LoiTim('Đặt sai chỗ: '+T[p]);return dk(T[p++])}
  function dk(t){var m=/^([A-Za-z_][\w.]*)\s*(!=|>=|<=|=|>|<)\s*([\s\S]*)$/.exec(t);
    if(!m||t[0]==='"'){var c=t.replace(/^"|"$/g,'').toLowerCase(),re=c.indexOf('*')>=0?new RegExp(c.replace(/[.+^${}()|[\]\\?]/g,'\\$&').replace(/\*/g,'.*'),'i'):null;return function(e){return Object.keys(e).some(function(k){var v=String(e[k]).toLowerCase();return re?re.test(v):v.indexOf(c)>=0})}}
    var f=m[1].toLowerCase(),o=m[2],v=m[3].replace(/^"|"$/g,'');if(truong&&truong.indexOf(f)<0)throw new LoiTim('Không có trường "'+m[1]+'". Các trường đang có: '+truong.join(', ')+'.');
    if(v==='')throw new LoiTim('Sau '+f+o+' phải có giá trị.');
    if(o==='='||o==='!='){var r=mau(v);return function(e){var c=e[f]!==undefined&&r.test(String(e[f]));return o==='='?c:!c}}
    return function(e){var x=e[f];if(x===undefined)return false;var a=parseFloat(x),b=parseFloat(v),n=/^-?[\d.]+$/.test(v)&&/^-?[\d.]+$/.test(String(x));if(!n){a=String(x);b=v}return o==='>'?a>b:o==='<'?a<b:o==='>='?a>=b:a<=b}}
  var r=hoac();if(p<T.length)throw new LoiTim('Thừa phần: '+T.slice(p).join(' '));return r}
function tim(s,B,truong){return B.filter(dichTim(s,truong))}
function gom(B,f){var o={};B.forEach(function(e){var v=e[f];if(v!==undefined)o[v]=(o[v]||0)+1});return Object.keys(o).map(function(k){return [k,o[k]]}).sort(function(a,b){return b[1]-a[1]||sosanh(a[0],b[0])})}
/* dịch sang câu tương đương của Splunk và Sentinel, để người học thấy ý giống nhau */
function dichRa(s,g){var T;try{T=tuTim(s)}catch(e){return null}
  function m(t){var x=/^([A-Za-z_][\w.]*)\s*(!=|>=|<=|=|>|<)\s*([\s\S]*)$/.exec(t);return t[0]==='"'?null:x}
  var spl=T.map(function(t){return /^(and|or|not)$/i.test(t)?t.toUpperCase():t}).join(' ');
  var kq=[],can=false;T.forEach(function(t){if(/^(and|or)$/i.test(t)){kq.push(t.toLowerCase());can=false;return}if(t===')'){kq.push(')');can=true;return}if(can)kq.push('and');can=false;if(/^not$/i.test(t)){kq.push('not');return}if(t==='('){kq.push('(');return}
    var x=m(t);if(!x){kq.push('* contains "'+t.replace(/^"|"$/g,'').replace(/\*/g,'')+'"')}else{var v=x[3].replace(/^"|"$/g,''),n=/^\d+$/.test(v),op=x[2],h=v.replace(/\*/g,'');
      if(v.indexOf('*')>=0)kq.push((op==='!='?'not(':'')+x[1]+(v[0]==='*'&&v.slice(-1)==='*'?' contains ':v[0]==='*'?' endswith ':v.slice(-1)==='*'?' startswith ':' matches regex ')+'"'+(v[0]!=='*'&&v.slice(-1)!=='*'?v.replace(/\*/g,'.*'):h)+'"'+(op==='!='?')':''));
      else kq.push(x[1]+' '+(op==='='?(n?'==':'=~'):op==='!='?(n?'!=':'!~'):op)+' '+(n?v:'"'+v+'"'))}can=true});
  var k=kq.join(' ').replace(/not (\w[^()]*?)(?= and | or |$)/g,'not($1)');
  return {spl:'index=soc '+spl+(g?' | stats count by '+g+' | sort - count':''),kql:'SuKien'+(k?'\n| where '+k:'')+(g?'\n| summarize count() by '+g+'\n| order by count_ desc':'')}}
goc.LOI={May:May,tim:tim,gom:gom,dichRa:dichRa,dichTim:dichTim};
if(typeof module!=='undefined')module.exports=goc.LOI;
})(typeof window!=='undefined'?window:globalThis);
