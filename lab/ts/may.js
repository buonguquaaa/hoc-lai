/* Phần tính toán của các ô thực hành. Chép lại từ code Python trong repo, đã đối chiếu kết quả hai bên. */
(function(G){
'use strict';
/* ---------- siem-dashboard: parsers.py ---------- */
var THANG={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
var DAU=/^(?<ts>[A-Z][a-z]{2}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2})\s+(?<host>\S+)\s+(?<proc>[\w\-./]+?)(?:\[(?<pid>\d+)\])?:\s+(?<msg>.*)$/;
var DAU2=/^(?<ts>\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?)\s+(?<host>\S+)\s+(?<proc>[\w\-./]+?)(?:\[(?<pid>\d+)\])?:\s+(?<msg>.*)$/;
var IP='(?<ip>[0-9a-fA-F:.]+)';
var R=function(s){return new RegExp(s)};
var MAU=[
['login_failure',R('^Failed (?<method>password|publickey|none|keyboard-interactive/pam) for (?<invalid>invalid user )?(?<user>\\S+) from '+IP+' port (?<port>\\d+)')],
['login_success',R('^Accepted (?<method>password|publickey|keyboard-interactive/pam|gssapi-with-mic) for (?<user>\\S+) from '+IP+' port (?<port>\\d+)')],
['invalid_user',R('^Invalid user (?<user>\\S*) from '+IP+'(?: port (?<port>\\d+))?')],
['login_failure',/^pam_unix\((?<svc>[\w-]+):auth\): authentication failure;.*?rhost=(?<ip>\S*)(?:\s+user=(?<user>\S+))?/],
['max_auth_attempts',R('^(?:error: )?maximum authentication attempts exceeded for (?:invalid user )?(?<user>\\S+) from '+IP+' port (?<port>\\d+)')],
['connection_closed',R('^Connection closed by (?:(?:authenticating|invalid) user (?<user>\\S+) )?'+IP+' port (?<port>\\d+)')],
['session_opened',/^pam_unix\((?<svc>sshd|login|systemd-user):session\): session opened for user (?<user>[^\s(]+)/],
['session_closed',/^pam_unix\((?<svc>[\w-]+):session\): session closed for user (?<user>[^\s(]+)/],
['privilege_escalation',/^pam_unix\((?<svc>su(?:-l)?):session\): session opened for user (?<target>[^\s(]+)(?:\(uid=\d+\))? by (?<user>[^\s(]*)/],
['account_created',/^new user: name=(?<user>[^,]+),/],
['group_membership_changed',/^(?:add|added) '?(?<user>[^' ]+)'? to (?:group|shadow group) '?(?<group>[^' ]+)/],
['password_changed',/^pam_unix\(passwd:chauthtok\): password changed for (?<user>\S+)/]];
var SUDO=/^\s*(?<user>\S+) : (?:(?<fail>\d+ incorrect password attempts?) ; )?(?:TTY=(?<tty>\S+) ; )?PWD=(?<pwd>.+?) ; USER=(?<target>\S+) ; (?:COMMAND=(?<cmd>.+))?$/;
var SUDOSAI=/^pam_unix\(sudo:auth\): authentication failure;.*?ruser=(?<user>\S*)/;
var HD={login_failure:'failure',invalid_user:'failure',max_auth_attempts:'failure',login_success:'success',privilege_escalation:'success'};
function gio(t,nam){
  var m=/^([A-Z][a-z]{2})\s+(\d{1,2})\s+(\d{2}):(\d{2}):(\d{2})$/.exec(t);
  if(m)return Date.UTC(nam||2026,THANG[m[1]],+m[2],+m[3],+m[4],+m[5]);
  return Date.parse(/[Zz]|[+-]\d{2}:?\d{2}$/.test(t)?t.replace(/(\.\d{3})\d+/,'$1'):t.replace(/(\.\d{3})\d+/,'$1')+'Z');
}
function cau(msg,proc){
  var o={event_type:'auth_message',action:null,details:{}},m,g;proc=(proc||'').toLowerCase();
  if(proc==='sudo'||msg.indexOf(' : TTY=')>=0){
    if((m=SUDO.exec(msg))){g=m.groups;var hong=!!g.fail;
      o.username=g.user;o.event_type=hong?'sudo_failure':(g.target==='root'?'privilege_escalation':'sudo_command');o.action=hong?'failure':'success';
      o.details={tty:g.tty,pwd:g.pwd,target_user:g.target,command:g.cmd,method:'sudo'};return o}
    if((m=SUDOSAI.exec(msg))){o.username=m.groups.user||null;o.event_type='sudo_failure';o.action='failure';o.details={method:'sudo'};return o}
  }
  for(var k=0;k<MAU.length;k++){
    if(!(m=MAU[k][1].exec(msg)))continue;
    g=m.groups||{};o.event_type=MAU[k][0];
    if(g.user)o.username=g.user;if(g.ip)o.source_ip=g.ip;if(g.port)o.source_port=+g.port;
    if(g.method)o.details.auth_method=g.method;if(g.invalid)o.details.invalid_user=true;
    if(g.target){o.details.target_user=g.target;o.details.method='su'}
    if(g.group)o.details.group=g.group;if(g.svc)o.details.service=g.svc;
    o.action=HD[o.event_type]||null;
    if(proc==='sshd'&&/^(login_failure|login_success|invalid_user|max_auth_attempts)$/.test(o.event_type)){o.dest_port=22;o.protocol='ssh'}
    return o;
  }
  return o;
}
function tach(d,nam){
  d=d.replace(/[\r\n]+$/,'');var m=DAU.exec(d)||DAU2.exec(d);if(!m)return null;var g=m.groups,o=cau(g.msg,g.proc);
  o.timestamp=gio(g.ts,nam);o.hostname=g.host;o.process=g.proc;o.pid=g.pid?+g.pid:null;o.raw_message=d;o.message=g.msg;
  o.source_type='auth';o.normalized={};Object.keys(o.details).forEach(function(k){if(o.details[k]!=null)o.normalized[k]=o.details[k]});
  var s=muc(o);o.severity=s[0];o.ly_do=s[1];if(s[1].length)o.normalized.severity_reasons=s[1];return o;
}
/* ---------- severity.py (phần dành cho auth.log) ---------- */
var DIEM={login_failure:1,invalid_user:1,max_auth_attempts:2,sudo_command:1,sudo_failure:2,privilege_escalation:3,account_created:2,group_membership_changed:2,password_changed:1};
var BAC=['info','low','medium','high','critical'],DQ={root:1,admin:1,administrator:1,sa:1,oracle:1,postgres:1};
function muc(e){
  var d=DIEM[e.event_type]||0,l=d?['event_type='+e.event_type]:[],u=(e.username||'').toLowerCase();
  if(/^(login_failure|invalid_user|max_auth_attempts)$/.test(e.event_type)&&DQ[u]){d=Math.max(d,2);l.push('nhắm vào tài khoản đặc quyền ('+u+')')}
  if(e.event_type==='login_success'&&DQ[u]&&e.source_ip){d=Math.max(d,2);l.push('đăng nhập từ xa bằng tài khoản đặc quyền')}
  if(e.event_type==='privilege_escalation')l.push('nâng quyền lên root');
  return [BAC[Math.min(d,4)],l];
}
/* ---------- correlation.py ---------- */
var THIEU={};
function lay(e,p){var c=e,a=p.split('.');for(var i=0;i<a.length;i++){if(c&&typeof c==='object'&&a[i] in c&&c[a[i]]!==undefined)c=c[a[i]];else if(i===0&&e.normalized&&a[i] in e.normalized)c=e.normalized[a[i]];else return THIEU}return c}
function ipso(s){var m=/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(s);return m?((+m[1]<<24)>>>0)+(+m[2]<<16)+(+m[3]<<8)+ +m[4]:null}
function cidr(v,L){var x=ipso(String(v));if(x===null)return false;return [].concat(L).some(function(c){var p=c.split('/'),n=ipso(p[0]),b=32-(+p[1]);return Math.floor(x/Math.pow(2,b))===Math.floor(n/Math.pow(2,b))})}
function so(a,op,e){
  if(op==='exists')return a!==THIEU&&a!=null;if(op==='not_exists')return a===THIEU||a==null;
  if(a===THIEU||a==null)return /^(ne|not_in|not_contains|not_in_cidr)$/.test(op);
  if(Array.isArray(a)){var P={ne:'eq',not_in:'in',not_contains:'contains',not_in_cidr:'in_cidr'}[op];return P?!a.some(function(x){return so(x,P,e)}):a.some(function(x){return so(x,op,e)})}
  var A=String(a).toLowerCase(),E=String(e).toLowerCase();
  switch(op){case'eq':return A===E;case'ne':return A!==E;case'in':return [].concat(e).some(function(v){return so(a,'eq',v)});case'not_in':return !so(a,'in',e);
  case'contains':return A.indexOf(E)>=0;case'not_contains':return A.indexOf(E)<0;case'regex':return new RegExp(e,'i').test(String(a));case'startswith':return A.indexOf(E)===0;case'endswith':return A.slice(-E.length)===E;
  case'gt':return +a>+e;case'gte':return +a>=+e;case'lt':return +a<+e;case'lte':return +a<=+e;case'in_cidr':return cidr(a,e);case'not_in_cidr':return !cidr(a,e)}
  throw Error('toán tử lạ '+op);
}
function dk(e,c){if(c.any)return c.any.some(function(x){return dk(e,x)});if(c.all)return c.all.every(function(x){return dk(e,x)});return so(lay(e,c.field),c.op||'eq',c.value)}
function du(e,L){return (L||[]).every(function(c){return dk(e,c)})}
function nhom(r,e){var o=[];for(var i=0;i<r.group_by.length;i++){var v=lay(e,r.group_by[i]);if(v===THIEU||v==null||v==='')return null;o.push(String(v))}return o.join('|')}
function May(luat){this.luat=luat;this.cs={};this.ch={};this.cd={};this.nen={};this.no={};this.gan={}}
May.prototype.ban=function(r,g,ts,x){
  var k=r.name+'¦'+g;if(this.cd[k]!==undefined&&ts<this.cd[k]){this.nen[r.name]=(this.nen[r.name]||0)+1;return {bi_nen:true,luat:r,nhom:g}}
  if(r.cooldown_seconds>0)this.cd[k]=ts+r.cooldown_seconds*1000;this.no[r.name]=(this.no[r.name]||0)+1;
  return Object.assign({luat:r,nhom:g,luc:ts},x);
};
May.prototype.chay=function(e){
  var ra=[],me=this;this.luat.forEach(function(r){var c=me.mot(r,e);if(c)ra.push(c)});return ra;
};
May.prototype.mot=function(r,e){
  var d=r.definition,ts=e.timestamp,id=e.id,w=r.window_seconds*1000,k,q,g,ds;
  if(r.rule_type==='sequence')return this.chuoi(r,e);
  if(!du(e,d.conditions))return null;g=nhom(r,e);if(g===null)return null;k=r.name+'¦'+g;this.gan[r.name]=g;q=this.cs[k]=this.cs[k]||[];
  if(r.rule_type==='threshold'){
    q.push([ts,id]);while(q.length&&q[0][0]<ts-w)q.shift();
    if(q.length<d.count)return null;ds=q.slice();q.length=0;
    return this.ban(r,g,ts,{ids:ds.map(function(x){return x[1]}),tu:ds[0][0],den:ts,loi:ds.length+' sự kiện khớp cho '+r.group_by.join('+')+'='+g+' trong '+r.window_seconds+' giây (ngưỡng '+d.count+')'});
  }
  var v=lay(e,d.target_field);if(v===THIEU||v==null||v==='')return null;
  q.push([ts,id,String(v)]);while(q.length&&q[0][0]<ts-w)q.shift();
  var kh=Array.from(new Set(q.map(function(x){return x[2]})));if(kh.length<d.threshold)return null;ds=q.slice();q.length=0;
  return this.ban(r,g,ts,{ids:ds.map(function(x){return x[1]}),tu:ds[0][0],den:ts,khac:kh,loi:r.group_by.join('+')+'='+g+' có '+kh.length+' giá trị '+d.target_field+' khác nhau trong '+r.window_seconds+' giây (ngưỡng '+d.threshold+')'});
};
May.prototype.chuoi=function(r,e){
  var B=r.definition.steps,ts=e.timestamp,id=e.id,w=r.window_seconds*1000,can=function(i){return Math.max(1,B[i].min_count||1)};
  if(!du(e,r.definition.conditions))return null;
  var m=B.map(function(s){return du(e,s.conditions)});if(m.indexOf(true)<0)return null;
  var g=nhom(r,e);if(g===null)return null;var k=r.name+'¦'+g,s=this.ch[k];if(s||m[0])this.gan[r.name]=g;
  if(s&&ts-s.tu>w){var giu=s.buoc===0?s.ev.filter(function(x){return x[0]>=ts-w}):[];if(giu.length){s.ev=giu;s.tu=giu[0][0];s.dem[0]=giu.length}else{s=null;delete this.ch[k]}}
  if(!s){if(!m[0])return null;s=this.ch[k]={buoc:0,dem:[1],ev:[[ts,id,0]],tu:ts}}
  else{var c=s.buoc,n=c+1;
    if(n<B.length&&m[n]&&s.dem[c]>=can(c)){s.buoc=n;s.dem.push(1);s.ev.push([ts,id,n])}
    else if(m[c]){s.dem[c]++;s.ev.push([ts,id,c]);if(c===0){s.ev=s.ev.filter(function(x){return x[0]>=ts-w});s.tu=s.ev[0][0];s.dem[0]=s.ev.length}}
    else return null}
  var L=B.length-1;if(s.buoc===L&&s.dem[L]>=can(L)){delete this.ch[k];
    return this.ban(r,g,ts,{ids:s.ev.map(function(x){return x[1]}),tu:s.tu,den:ts,loi:'Hoàn tất chuỗi hành vi cho '+r.group_by.join('+')+'='+g+': '+B.map(function(b,i){return b.name+'('+s.dem[i]+')'}).join(' -> ')+' trong '+Math.floor((ts-s.tu)/1000)+' giây'})}
  return null;
};
/* tiến độ của một luật, để vẽ thanh đếm */
May.prototype.xem=function(r,luc){
  var g=this.gan[r.name];if(g===undefined)return null;var k=r.name+'¦'+g,d=r.definition,im=this.cd[k]!==undefined&&luc<this.cd[k]?this.cd[k]:0;
  if(r.rule_type==='sequence'){var s=this.ch[k];return {nhom:g,im:im,buoc:d.steps.map(function(b,i){return {ten:b.name,co:s&&s.dem[i]||0,can:Math.max(1,b.min_count||1)}})}}
  var q=(this.cs[k]||[]).filter(function(x){return x[0]>=luc-r.window_seconds*1000});
  if(r.rule_type==='threshold')return {nhom:g,im:im,co:q.length,can:d.count};
  var kh=Array.from(new Set(q.map(function(x){return x[2]})));return {nhom:g,im:im,co:kh.length,can:d.threshold,khac:kh};
};
/* ---------- giải mã URL, giống urllib.parse.unquote ---------- */
function giaiMa(s,cong){
  if(cong)s=s.replace(/\+/g,' ');
  return s.replace(/(?:%[0-9a-fA-F]{2})+/g,function(x){var b=x.match(/[0-9a-fA-F]{2}/g).map(function(h){return parseInt(h,16)});return new TextDecoder('utf-8').decode(new Uint8Array(b))});
}
/* ---------- cve-detection-lab: chấm điểm ---------- */
function rx(s){var c='';s=s.trim().replace(/^\(\?i\)/,function(){c='i';return ''});return new RegExp(s,c)}
function cham(re,truong,mau){
  var o={tp:0,fp:0,tn:0,fn:0,ket:[]};
  mau.forEach(function(m){var t=null;for(var i=0;i<truong.length&&!t;i++){var v=m[truong[i]];if(v){var x=re.exec(String(v));if(x&&x[0]!=='')t={f:truong[i],a:x.index,b:x.index+x[0].length}}}
    var b=!!t,d=!!m.expected_alert;o[b?(d?'tp':'fp'):(d?'fn':'tn')]++;o.ket.push({bat:b,cho:t,loai:b?(d?'tp':'fp'):(d?'fn':'tn')})});
  return o;
}
/* chuỗi ba bước của siem_engine.py: khác siem-dashboard ở chỗ đồng hồ tính từ bước 1 */
function chuoiCve(buoc,cuaSo,ev){
  var P={},ra=[];ev.forEach(function(e){var g=e.ip,p=P[g]||[0,e.t],i=p[0],t0=p[1];if(i>0&&e.t-t0>cuaSo){i=0;t0=e.t}
    if(e.b!==i)return;if(i===0)t0=e.t;i++;if(i===buoc){ra.push(g);delete P[g]}else P[g]=[i,t0]});return {bao:ra,tien:P};
}
/* luật ngưỡng, dùng cho ô chỉnh ngưỡng (giây) */
function nguong(T,n,w){var q=[],ra=[];T.forEach(function(t){q.push(t);while(q.length&&q[0]<t-w)q.shift();if(q.length>=n){ra.push(t);q=[]}});return ra}
var X={tach:tach,May:May,giaiMa:giaiMa,rx:rx,cham:cham,chuoiCve:chuoiCve,nguong:nguong,gio:gio};
if(typeof module!=='undefined'&&module.exports)module.exports=X;else G.MAY=X;
})(this);
