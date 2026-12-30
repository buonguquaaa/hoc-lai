/* Giao diện của các ô thực hành. Phần tính toán nằm ở may.js. */
(function(){
'use strict';
var TRANG=document.body.dataset.cur||'x',MAY=window.MAY;
var L={g:function(k){try{return localStorage.getItem('tu0:'+k)}catch(e){return null}},s:function(k,v){try{v?localStorage.setItem('tu0:'+k,v):localStorage.removeItem('tu0:'+k)}catch(e){}}};
function h(t,c,con,a){var e=document.createElement(t);if(c)e.className=c;if(con!=null)[].concat(con).forEach(function(x){if(x!=null)e.append(x)});if(a)Object.keys(a).forEach(function(k){if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),a[k]);else if(k==='html')e.innerHTML=a[k];else if(a[k]!==false&&a[k]!=null)e.setAttribute(k,a[k]===true?'':a[k])});return e}
function nut(chu,f,phu){return h('button','nutb'+(phu?' nutp':''),chu,{type:'button',onclick:f})}
function live(c){return h('div',c,null,{'aria-live':'polite'})}
function hai(n){return ('0'+n).slice(-2)}
function hms(ts){var d=new Date(ts);return hai(d.getUTCHours())+':'+hai(d.getUTCMinutes())+':'+hai(d.getUTCSeconds())}
function phut(s){return Math.floor(s/60)+':'+hai(Math.round(s%60))}
/* ---------- tiến độ cả trang ---------- */
var DEM={},thanh;
function saiDS(){var o=[];try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('tu0:sai:')===0)o.push(k.slice(8))}}catch(e){}return o.sort()}
function sai(k,co){L.s('sai:'+k,co?'1':'')}
var SAN=false;
function demLai(k,co,tong){DEM[k]=[co,tong];var a=0,b=0;Object.keys(DEM).forEach(function(x){a+=DEM[x][0];b+=DEM[x][1]});if(thanh){thanh.querySelector('span').textContent='Đã làm '+a+'/'+b+' việc.';thanh.querySelector('i').style.width=(b?100*a/b:0)+'%'}if(SAN&&b&&a===b&&window.xongBai)window.xongBai()}
/* ---------- điền đáp án ---------- */
function gon(s){s=String(s).toLowerCase().trim().replace(/^["'`]+|["'`]+$/g,'').replace(/\s+/g,' ');return /^[\d.,\s]+$/.test(s)?s.replace(/[.,\s]/g,''):s}
function dien(el,d,k0,dem){
  var dung=0,o=h('ol','dien');
  function ve(){dem.textContent=dung+'/'+d.cau.length;demLai(k0,dung,d.cau.length)}
  d.cau.forEach(function(c,i){
    var k=k0+'-'+i,sai=0,li=h('li'),ip=h('input','',null,{type:'text',autocomplete:'off',autocapitalize:'off',spellcheck:'false','aria-label':'Đáp án câu '+(i+1),placeholder:c.cho||'Gõ đáp án'}),
    ra=live('ra'),bk=nut('Kiểm tra',thu),bg=c.goi_y&&nut('Gợi ý',goi,1),bd=nut('Xem đáp án',function(){xong(false)},1),ng=0;bd.hidden=true;
    li.append(h('div','cau',null,{html:c.hoi}),h('div','hang',[ip,bk,bg,bd]),ra);o.append(li);
    ip.addEventListener('keydown',function(e){if(e.key==='Enter')thu()});
    function goi(){if(ng<c.goi_y.length){ra.className='ra goi';ra.innerHTML='<b>Gợi ý '+(ng+1)+'.</b> '+c.goi_y[ng];ng++;if(ng>=c.goi_y.length)bg.disabled=true}bd.hidden=false}
    function thu(){var v=ip.value;if(!v.trim()){ra.className='ra';ra.textContent='Gõ đáp án vào ô trước đã.';return}
      if(c.dap.some(function(x){return gon(x)===gon(v)})||(c.mau&&new RegExp(c.mau,'i').test(v.trim())))return xong(true);
      sai++;ra.className='ra sai';var t=c.sai&&Object.keys(c.sai).find(function(x){return gon(x)===gon(v)});ra.innerHTML=t!==undefined&&t!==false?'<b>Chưa đúng.</b> '+c.sai[t]:'<b>Chưa đúng.</b> Thử lại'+(bg&&!bg.disabled?', hoặc bấm Gợi ý.':'.');if(sai>1)bd.hidden=false}
    function xong(t,cu){if(t){dung++;ip.value=ip.value||c.dap[0];li.className='roi';if(!cu)L.s(k,'1')}else{ip.value=c.dap[0];li.className='xem'}
      ip.readOnly=true;[bk,bg,bd].forEach(function(b){if(b)b.hidden=true});ra.className='ra '+(t?'dung':'goi');ra.innerHTML='<p><b>'+(t?'Đúng.':'Đáp án: ')+'</b>'+(t?'':' <code></code>')+'</p>'+(c.giai||'');if(!t)ra.querySelector('code').textContent=c.dap[0];ve()}
    if(L.g(k))xong(true,1);
  });
  el.append(o,h('p','lamlai',nut('Xóa hết, làm lại',function(){d.cau.forEach(function(c,i){L.s(k0+'-'+i,'')});el.textContent='';dien(el,d,k0,dem)},1)));ve();
}
/* ---------- chọn một đáp án ---------- */
function chon(el,d,k0,dem){
  var n=0,kq=(L.g(k0)||'').split('').map(Number),hop=h('div');el.append(hop);if(!L.g(k0))kq=[];
  function ve(){var a=kq.filter(Boolean).length;dem.textContent=a+'/'+d.cau.length;demLai(k0,a,d.cau.length)}
  function ma(c){return c.ma?h('pre','ma-de',String(c.ma).replace(/\n$/,'')):null}
  function mot(){hop.textContent='';ve();if(n>=d.cau.length)return het();
    var c=d.cau[n],ra=live('ra'),ds=h('div','lua'),tiep=nut(n+1<d.cau.length?'Câu tiếp':'Xem kết quả',function(){n++;mot()});tiep.hidden=true;
    c.chon.forEach(function(x,i){ds.append(h('button','lc',null,{type:'button',html:x,onclick:function(){if(!tiep.hidden)return;var t=i===c.dung;kq[n]=t?1:2;sai(k0+':'+n,!t);L.s(k0,kq.map(function(z){return z||0}).join(''));
      [].forEach.call(ds.children,function(b,j){b.disabled=true;if(j===c.dung)b.classList.add('dung');else if(j===i)b.classList.add('sai')});ra.className='ra '+(t?'dung':'sai');ra.innerHTML='<p><b>'+(t?'Đúng.':'Chưa đúng.')+'</b></p>'+(c.vi_sao||'');tiep.hidden=false;tiep.focus({preventScroll:true});ve()}}))});
    hop.append(h('p','thu-so','Câu '+(n+1)+' trên '+d.cau.length),h('div','cau',null,{html:c.de}),ma(c)||'',ds,ra,h('p','hang',tiep))}
  function het(){var a=kq.filter(function(x){return x===1}).length,s=d.cau.filter(function(c,i){return kq[i]!==1});
    hop.append(h('p','thu-ket','Bạn đúng '+a+'/'+d.cau.length+' câu.'));if(d.xong)hop.append(h('div','',null,{html:d.xong}));
    if(s.length){hop.append(h('p','','Xem lại các câu sai:'));s.forEach(function(c){var x=h('details','',[h('summary','',null,{html:c.de}),ma(c)||'',h('div','',null,{html:'<p><b>Đáp án: </b>'+c.chon[c.dung]+'</p>'+(c.vi_sao||'')})]);hop.append(x)})}
    hop.append(h('p','hang',nut('Làm lại từ đầu',function(){n=0;kq=[];L.s(k0,'');mot()},1)))}
  if(kq.length>=d.cau.length)n=d.cau.length;else n=kq.length;mot();
}
/* ---------- xếp thứ tự ---------- */
function xep(el,d,k0,dem){
  var T=d.muc,N=T.length,tt=T.map(function(_,i){return i}),ra=live('ra'),o=h('ol','xep');
  tt.sort(function(a,b){return ((a*7+3)%N+a*.01)-((b*7+3)%N+b*.01)});if(tt.every(function(x,i){return x===i}))tt.reverse();
  function ve(kt){o.textContent='';tt.forEach(function(x,i){var li=h('li',kt?(x===i?'dung':'sai'):'',[h('span','',null,{html:T[x].chu+(kt===2&&T[x].vi_sao?'<small>'+T[x].vi_sao+'</small>':'')}),h('span','muiten',kt===2?null:[h('button','','↑',{type:'button','aria-label':'Đưa lên',disabled:i===0,onclick:function(){doi(i,-1)}}),h('button','','↓',{type:'button','aria-label':'Đưa xuống',disabled:i===N-1,onclick:function(){doi(i,1)}})])]);o.append(li)})}
  function doi(i,b){var x=tt[i];tt[i]=tt[i+b];tt[i+b]=x;ra.textContent='';ve();var z=o.children[i+b].querySelectorAll('button')[b<0?0:1];if(z&&!z.disabled)z.focus()}
  var bk=nut('Kiểm tra',function(){var a=tt.filter(function(x,i){return x===i}).length;if(a===N){L.s(k0,'1');het()}else{ve(1);ra.className='ra sai';ra.innerHTML='<b>'+a+'/'+N+' vị trí đúng.</b> Ô viền đỏ đang nằm sai chỗ.'}});
  function het(){tt=T.map(function(_,i){return i});ve(2);ra.className='ra dung';ra.innerHTML='<p><b>Đúng thứ tự.</b></p>'+(d.xong||'');bk.hidden=true;dem.textContent='1/1';demLai(k0,1,1)}
  dem.textContent='0/1';demLai(k0,0,1);ve();el.append(o,h('p','hang',bk),ra);if(L.g(k0))het();
}
/* ---------- phòng thi luật ---------- */
var TT={tp:['Bắt được','tp'],fn:['Bỏ sót','fn'],fp:['Gọi oan','fp'],tn:['Để yên','tn']};
function phongThi(el,d,k0,dem){
  var CD=d.che_do==='content',mau=d.mau.concat(),them=false,truong=d.truong,loi=live('ra'),so=h('div','diem',null,{'aria-live':'polite'}),bang=h('ol','de'),nv=h('ul','nv'),ta,sel,nc,ten,luatRa;
  var NV=(d.nhiem_vu||[]).map(function(x,i){var li=h('li',L.g(k0+'-'+i)?'roi':'',null,{html:'<span>'+x.chu+'</span>'});nv.append(li);return li});
  function xongNV(i){if(!NV[i].classList.contains('roi')){NV[i].className='roi';L.s(k0+'-'+i,'1')}demNV()}
  function demNV(){var a=NV.filter(function(x){return x.className==='roi'}).length;if(NV.length){dem.textContent=a+'/'+NV.length;demLai(k0,a,NV.length)}}
  function chu(m,t){var o=h('div','ct');truong.forEach(function(f){var v=m[f];if(v==null||v===''||v==='-')return;if(f!=='uri'&&f!=='uri_raw'&&!(t&&t.f===f)&&!/[$%]/.test(v)&&!d.hien)return;if(d.hien&&d.hien.indexOf(f)<0&&!(t&&t.f===f))return;
      var p=h('div','',f==='uri'||f==='uri_raw'?null:h('em','',f+': '));if(t&&t.f===f){p.append(v.slice(0,t.a),h('mark','',v.slice(t.a,t.b)),v.slice(t.b))}else p.append(v);o.append(p)});
    if(m.note)o.append(h('small','',m.note));return o}
  function chay(){var re,o;loi.textContent='';loi.className='ra';
    if(CD){var c=ten.value;truong=[sel.value];re={exec:function(v){if(!c)return null;var i=nc.checked?v.toLowerCase().indexOf(c.toLowerCase()):v.indexOf(c);return i<0?null:Object.assign([v.slice(i,i+c.length)],{index:i})}};
      luatRa.textContent='alert http any any -> $HOME_NET any (msg:"LUAT CUA TOI"; flow:established,to_server; '+sel.value.replace('uri_raw','http.uri.raw').replace(/^uri$/,'http.uri').replace('user_agent','http.user_agent')+'; content:"'+c.replace(/[";|\\]/g,function(x){return '|'+x.charCodeAt(0).toString(16)+'|'})+'"; '+(nc.checked?'nocase; ':'')+'sid:1000090; rev:1;)'}
    else{try{re=MAY.rx(ta.value||'(?!)')}catch(e){loi.className='ra sai';loi.textContent='Regex chưa hợp lệ: '+e.message;return}}
    var M=them?mau.concat(d.them):mau;o=MAY.cham(re,truong,M);bang.textContent='';
    var nhomA=[],nhomB=[];M.forEach(function(m,i){var k=o.ket[i],sai=CD?k.bat:(k.loai==='fn'||k.loai==='fp');(sai?nhomA:nhomB).push(h('li',CD?(k.bat?'tp':'tn'):TT[k.loai][1],[h('i','',String(i+1)),h('b','',CD?(k.bat?'Trúng':''):TT[k.loai][0]),chu(m,k.cho)]))});
    if(nhomA.length)bang.append(h('li','nhom',(CD?'Trúng ':'Đang sai ')+nhomA.length+' dòng'));nhomA.forEach(function(x){bang.append(x)});
    if(nhomB.length)bang.append(h('li','nhom',(CD?'Không trúng ':'Đang đúng ')+nhomB.length+' dòng'));nhomB.forEach(function(x){bang.append(x)});
    var tc=o.tp+o.fn,la=o.fp+o.tn;so.textContent='';
    if(CD)so.append(h('span','','Luật trúng '+(o.tp+o.fp)+'/'+M.length+' request.'));
    else so.append(h('span','','Bắt được '+o.tp+'/'+tc+' tấn công ('+Math.round(100*o.tp/tc)+'%)'),h('span','','Gọi oan '+o.fp+'/'+la+' dòng lành ('+Math.round(100*o.fp/la)+'%)'));
    var tr=o.ket.map(function(k,i){return k.bat?i+1:0}).filter(Boolean).join(',');
    (d.nhiem_vu||[]).forEach(function(x,i){if(x.trung!==undefined){if(tr===x.trung.join(',')&&(!x.o||x.o===sel.value))xongNV(i);return}
      var c=x.can;if(!!c.them!==them)return;var ok=true;['tp','fp','tn','fn'].forEach(function(z){if(c[z]===undefined)return;var y=String(c[z]),m=/^(>=|<=|>|<)?(\d+)$/.exec(y),v=o[z],w=+m[2];if(!(m[1]==='>='?v>=w:m[1]==='<='?v<=w:m[1]==='>'?v>w:m[1]==='<'?v<w:v===w))ok=false});if(ok)xongNV(i)})}
  if(CD){sel=h('select','',d.o.map(function(x){return h('option','',x[1],{value:x[0]})}),{'aria-label':'Tìm trong ô nào',onchange:chay});ten=h('input','',null,{type:'text',spellcheck:'false',autocomplete:'off','aria-label':'Chuỗi cần tìm',placeholder:'chuỗi cần tìm',oninput:chay});nc=h('input','',null,{type:'checkbox',onchange:chay});luatRa=h('code','');
    el.append(h('div','hang',[h('label','tl',['Tìm trong ',sel]),h('label','tl rong',['chuỗi ',ten]),h('label','tl',[nc,' không phân biệt hoa thường'])]),h('div','code',[h('div','cbar',h('span','','Luật Suricata tương ứng')),h('pre','xuong',luatRa)]))}
  else{ta=h('textarea','',null,{rows:3,spellcheck:'false','aria-label':'Regex của luật',placeholder:'Gõ regex ở đây, hoặc bấm một nút nạp nhanh',oninput:chay});ta.value=d.bat_dau!==undefined?d.bat_dau:d.luat[0].re;
    el.append(h('div','hang',[h('span','mo','Nạp nhanh:')].concat(d.luat.map(function(x){return nut(x.ten,function(){ta.value=x.re;chay()},1)}))),ta);
    if(d.them)el.append(h('p','hang',h('label','tl',[h('input','',null,{type:'checkbox',onchange:function(e){them=e.target.checked;chay()}}),' Thêm '+d.them.length+' dòng lạ vào đề'])))}
  if(NV.length)el.append(h('p','mo','Nhiệm vụ, tự đánh dấu khi bạn làm được:'),nv);
  el.append(loi,so,bang);chay();demNV();
}
/* ---------- giải mã URL ---------- */
function giaiMa(el,d){
  var ip=h('input','',null,{type:'text',spellcheck:'false','aria-label':'Chuỗi cần giải mã',oninput:chay}),ra=h('div','gm',null,{'aria-live':'polite'});ip.value=d.mau_thu[0].chu;
  function chay(){ra.textContent='';var s=ip.value,n=d.lan||2;for(var i=0;i<=n;i++){var t=i?MAY.giaiMa(s,d.cong):s,doi=i&&t!==s;s=t;
    ra.append(h('div','gm-h',[h('b','',i?'Sau lần '+i:'Bản gốc'),h('code',doi?'doi':'',s||' '),h('span','',(d.tim||[]).map(function(x){var co=new RegExp(x.re,'i').test(s);return h('span','tag '+(co?'co':''),(co?'thấy ':'không thấy ')+x.ten)}))]))}}
  el.append(h('div','hang',[h('span','mo','Chuỗi mẫu:')].concat(d.mau_thu.map(function(x){return nut(x.ten,function(){ip.value=x.chu;chay()},1)}))),ip,ra);chay();
}
/* ---------- SIEM thu nhỏ ---------- */
var LOAI={login_failure:'đăng nhập sai',login_success:'đăng nhập đúng',invalid_user:'tài khoản không tồn tại',privilege_escalation:'lên quyền root',session_opened:'mở phiên',session_closed:'đóng phiên',account_created:'tạo tài khoản',auth_message:'không hiểu, chỉ lưu lại',connection_closed:'đóng kết nối',sudo_failure:'sudo sai mật khẩu',sudo_command:'lệnh sudo',group_membership_changed:'thêm vào nhóm'},
MUC={info:'thông tin',low:'thấp',medium:'trung bình',high:'cao',critical:'nghiêm trọng'},BC={failed_logins:'sai',successful_login:'vào được',privilege_escalation:'lên root'};
function siem(el,d){
  var bo=[{ten:'File mẫu 23 dòng',log:d.mau.log}].concat(d.bo_them||[]).map(function(b){return {ten:b.ten,log:Array.isArray(b.log)?b.log:String(b.log).replace(/\n+$/,'').split('\n')}});if(d.chi_bo_them)bo.shift();
  var luat=JSON.parse(JSON.stringify(d.mau.luat));if(d.chi)luat=luat.filter(function(r){return d.chi.indexOf(r.name)>=0});
  var log=bo[0].log.slice(),p=0,may,BAO,no,cuoi,e0,theoLog=true;
  var ol=h('ol','sl',null,{tabindex:'0','aria-label':'Các dòng log'}),ct=h('div','sct',null,{'aria-live':'polite'}),lu=h('div','slu'),ba=h('div','sba',null,{'aria-live':'polite'}),ta=h('textarea','',null,{rows:10,spellcheck:'false','aria-label':'Sửa log'});ta.hidden=true;
  function dau(){may=new MAY.May(luat);p=0;BAO=[];no={};cuoi=0;e0=null}
  function buoc(){if(p>=log.length)return;var e=MAY.tach(log[p],2026);if(e){if(!theoLog)e.timestamp=Date.UTC(2026,11,25,9,0,0)+p*20;e.id=p;cuoi=e.timestamp;may.chay(e).forEach(function(c){c.dong=p;if(c.bi_nen){no[p]=no[p]||'nen';return}no[p]='bao';BAO.push(c)})}e0=e;p++}
  function ve(){ol.textContent='';log.forEach(function(l,i){ol.append(h('li',(i===p-1?'nay ':i<p-1?'qua ':'')+(no[i]||''),l))});var y=ol.children[Math.max(0,p-1)];if(y)ol.scrollTop=Math.max(0,y.offsetTop-ol.offsetTop-ol.clientHeight/2);
    ct.textContent='';if(p&&e0){ct.append(h('dl','',[['Giờ dùng để đếm',hms(e0.timestamp)],['Máy',e0.hostname],['Chuyện gì',(LOAI[e0.event_type]||'')+' ('+e0.event_type+')'],['Tài khoản',e0.username||'không có'],['IP nguồn',e0.source_ip||'không có'],['Mức của riêng dòng này',MUC[e0.severity]]].map(function(x){return h('div','',[h('dt','',x[0]),h('dd','',x[1])])})))}else ct.append(h('p','mo',p?'Dòng này không đúng dạng syslog nên bị bỏ qua.':'Bấm "Dòng kế" để đưa dòng đầu tiên vào.'));
    lu.textContent='';luat.forEach(function(r){var x=may.xem(r,cuoi),k=h('div','lu'+(x&&x.im?' im':''),h('b','',r.name));
      if(!x)k.append(h('small','','chưa có sự kiện nào khớp'));else if(x.buoc)k.append(h('div','bc',x.buoc.map(function(b){return h('span',b.co>=b.can?'du':b.co?'do2':'',(BC[b.ten]||b.ten)+' '+Math.min(b.co,99)+'/'+b.can)})),h('small','','theo '+r.group_by.join(', ')+' = '+x.nhom));
      else k.append(h('div','tv',h('i','',null,{style:'width:'+Math.min(100,100*x.co/x.can)+'%'})),h('small','',x.co+'/'+x.can+(r.rule_type==='aggregation'?' giá trị khác nhau':' lần')+', theo '+r.group_by.join(', ')+' = '+x.nhom.replace('|',', ')));
      if(x&&x.im)k.append(h('small','imm','đã kêu, im tới '+hms(x.im)));lu.append(k)});
    ba.textContent='';ba.append(h('p','sb-t','Cảnh báo ('+BAO.length+')'));if(!BAO.length)ba.append(h('p','mo','Chưa có.'));BAO.forEach(function(c){ba.append(h('div','cb '+c.luat.severity,[h('b','',c.luat.name),h('span','',MUC[c.luat.severity]+', kêu ở dòng '+(c.dong+1)),h('small','',c.loi)]))});
    b1.disabled=b2.disabled=p>=log.length;}
  var b1=nut('Dòng kế',function(){buoc();ve()}),b2=nut('Chạy hết',function(){while(p<log.length)buoc();ve()},1),b3=nut('Về đầu',function(){dau();ve()},1),
  b4=nut('Sửa log',function(){if(ta.hidden){ta.value=log.join('\n');ta.hidden=false;ol.hidden=true;b4.textContent='Dùng log này'}else{log=ta.value.split('\n').filter(function(x){return x.trim()});ta.hidden=true;ol.hidden=false;b4.textContent='Sửa log';dau();ve()}},1);
  var th=h('div','hang',[b1,b2,b3,b4]);if(bo.length>1)th.append(h('label','tl',['Bộ log ',h('select','',bo.map(function(b,i){return h('option','',b.ten,{value:i})}),{onchange:function(e){log=bo[+e.target.value].log.slice();ta.hidden=true;ol.hidden=false;b4.textContent='Sửa log';dau();ve()}})]));
  if(d.gio)th.append(h('label','tl',[h('input','',null,{type:'checkbox',checked:true,onchange:function(e){theoLog=e.target.checked;dau();ve()}}),' đếm theo giờ ghi trong log']));
  el.append(th,h('div','smini',[h('div','',[ol,ta,ct]),lu]),ba);
  if(d.chinh){var tb=h('tbody');luat.forEach(function(r){var df=r.definition,o=df.count!==undefined?[df,'count']:df.threshold!==undefined?[df,'threshold']:[df.steps[0],'min_count'];function so(x,k,ten){return h('td','',h('input','',null,{type:'number',min:0,value:x[k]||1,'aria-label':ten+' của '+r.name,onchange:function(e){x[k]=Math.max(k==='cooldown_seconds'?0:1,Math.round(+e.target.value)||0);var q=p;dau();while(p<q)buoc();ve()}}))}
      tb.append(h('tr','',[h('td','',r.name),so(o[0],o[1],'Ngưỡng'),so(r,'window_seconds','Cửa sổ'),so(r,'cooldown_seconds','Im lặng')]))});
    el.append(h('details','chinhl',[h('summary','','Chỉnh số của từng luật rồi xem khác gì'),h('div','bangc',h('table','',[h('thead','',h('tr','',['Luật','Ngưỡng','Cửa sổ (giây)','Im lặng sau khi kêu (giây)'].map(function(x){return h('th','',x)}))),tb]))]))}
  dau();ve();
}
/* ---------- chỉnh ngưỡng ---------- */
function nguong(el,d,k0,dem){
  var N=d.nguong,W=d.cua_so,max=d.dai,ra=h('div','ngl'),kl=live('ra'),NV=(d.nhiem_vu||[]),nv=h('ul','nv'),li=NV.map(function(x,i){var y=h('li',L.g(k0+'-'+i)?'roi':'',null,{html:'<span>'+x.chu+'</span>'});nv.append(y);return y});
  function keo(ten,mi,ma,b,v,f,dv){var s=h('output','',v+dv),r=h('input','',null,{type:'range',min:mi,max:ma,step:b,value:v,'aria-label':ten,oninput:function(){s.textContent=r.value+dv;f(+r.value);ve()}});return h('label','keo',[h('span','',ten),r,s])}
  function dNV(){if(!li.length)return;var a=li.filter(function(x){return x.className==='roi'}).length;dem.textContent=a+'/'+li.length;demLai(k0,a,li.length)}
  function ve(){ra.textContent='';var dung=[];d.lan.forEach(function(x,i){var k=MAY.nguong(x.t,N,W),keu=k.length>0,ok=keu===!!x.xau;dung.push(keu);
      ra.append(h('div','nl '+(ok?'ok':'ko'),[h('div','nl-t',[h('b','',x.ten),h('span','',keu?(x.xau?'Kêu lúc '+phut(k[0]):'Kêu oan lúc '+phut(k[0])):(x.xau?'Im: bỏ sót':'Im: đúng'))]),
        h('div','nl-v',x.t.map(function(t){return h('i',k.indexOf(t)>=0?'no':'',null,{style:'left:'+(100*t/max)+'%'})})),h('small','',x.mo_ta||'')]))});
    NV.forEach(function(x,i){if(x.keu.every(function(v,j){return v===null||v===dung[j]})&&li[i].className!=='roi'){li[i].className='roi';L.s(k0+'-'+i,'1')}});dNV();
    var s=d.lan.filter(function(x,i){return x.xau&&!dung[i]}).length,o=d.lan.filter(function(x,i){return !x.xau&&dung[i]}).length;kl.textContent='Với ngưỡng '+N+' lần trong '+W+' giây: bỏ sót '+s+', kêu oan '+o+'.'}
  el.append(keo('Kêu khi đủ',2,30,1,N,function(v){N=v},' lần'),keo('Trong vòng',10,900,10,W,function(v){W=v},' giây'));if(li.length)el.append(h('p','mo','Nhiệm vụ:'),nv);el.append(kl,ra);ve();
}
/* ---------- hàng đợi ---------- */
function hangDoi(el){
  var id,kho,hang,tay,bao,song,redis,nk=live('ra'),o=h('div','hd');
  function dau(){id=0;kho=[];hang=[];tay=null;bao=[];song=true;redis=true;nk.textContent='Mỗi ô là một dòng log. Ô đỏ là dòng làm luật kêu.'}
  function o1(n,c){return h('i',(n%3===0?'x ':'')+(c||''),String(n))}
  function cot(t,m,L,c){return h('div','hc '+(c||''),[h('b','',t),h('small','',m),h('div','ho',L)])}
  function ve(){o.textContent='';o.append(cot('MongoDB','kho, giữ mọi dòng',kho.map(function(n){return o1(n)})),cot('Redis',redis?'hàng chờ xử lý':'đang chết',hang.map(function(n){return o1(n)}),redis?'':'tat'),cot('Worker',song?(tay===null?'đang rảnh':'đang làm, chưa ký'):'đã tắt',tay===null?[]:[o1(tay,'dl')],song?'':'tat'),cot('Cảnh báo','người trực thấy',bao.map(function(n){return o1(n)}),'cbao'));
    bl.disabled=!song||(!hang.length&&tay===null);bl.textContent=tay===null?'Worker lấy một dòng':'Worker ký xong';bg.disabled=!song;bb.disabled=song;br.textContent=redis?'Cho Redis chết':'Bật lại Redis'}
  function gui(){for(var i=0;i<3;i++){id++;kho.push(id);if(redis)hang.push(id)}nk.textContent=redis?'Backend cất 3 dòng vào MongoDB trước, rồi mới xếp vào Redis.':'Ba dòng vẫn nằm trong MongoDB, nhưng không vào được hàng chờ. Log không mất, còn cảnh báo cho ba dòng này thì mất.';ve()}
  function lam(){if(tay===null){tay=hang.shift();if(tay%3===0){bao.push(tay);nk.textContent='Worker lấy dòng '+tay+', luật kêu, cảnh báo đã lưu. Nhưng worker CHƯA ký nhận với Redis.'}else nk.textContent='Worker lấy dòng '+tay+', so với luật, không có gì. Chưa ký.'}else{nk.textContent='Worker ký nhận (ACK) dòng '+tay+'. Redis gạch tên nó, việc này coi như xong.';tay=null}ve()}
  function giet(){song=false;nk.textContent=tay===null?'Worker tắt lúc đang rảnh. Log vẫn vào, hàng chờ cứ dài ra.':'Rút điện đúng lúc dòng '+tay+' đã làm nhưng chưa ký. Redis vẫn ghi: dòng này chưa xong.';ve()}
  function bat(){song=true;if(tay!==null){nk.textContent='Worker sống lại. Dòng '+tay+' treo quá 60 giây mà chưa ai ký, nên nó làm lại từ đầu.'+(tay%3===0?' Vì vậy sẽ có hai cảnh báo cho cùng một dòng.':'')+' Thà trùng còn hơn sót.';hang.unshift(tay);tay=null}else nk.textContent='Worker sống lại và làm tiếp hàng chờ. Nhưng các bộ đếm trong RAM đã về 0.';ve()}
  var bl=nut('',lam),bg=nut('Rút điện worker',giet,1),bb=nut('Bật lại worker',bat,1),br=nut('',function(){redis=!redis;nk.textContent=redis?'Redis sống lại. Dòng gửi lúc nó chết vẫn không tự vào hàng.':'Redis chết. Thử gửi log xem chuyện gì xảy ra.';ve()},1);
  el.append(h('div','hang',[nut('Gửi 3 dòng log',gui),bl,bg,bb,br,nut('Làm lại',function(){dau();ve()},1)]),nk,o);dau();ve();
}
/* ---------- chuỗi ba bước ---------- */
function chuoi(el,d){
  var t=0,ev=[],ip='A',o=h('div','ch'),nk=live('ra'),IPS={A:'203.0.113.77',B:'198.51.100.9'};
  function ve(){var k=MAY.chuoiCve(d.buoc.length,d.cua_so,ev);o.textContent='';
    ['A','B'].forEach(function(z){var p=k.tien[z]||[0,0],bao=k.bao.filter(function(x){return x===z}).length,het=p[0]>0&&t-p[1]>d.cua_so;o.append(h('div','ch-h',[h('b','',IPS[z]),h('div','bc',d.buoc.map(function(b,i){return h('span',i<p[0]&&!het?'du':'',(i+1)+'. '+b)})),h('small','',bao?'Đã kêu '+bao+' lần':(het?'Quá '+d.cua_so/60+' phút, tính lại từ đầu':p[0]?'Còn '+phut(d.cua_so-(t-p[1]))+' trước khi hết hạn':'Chưa thấy bước 1'))]))});
    o.append(h('ol','ch-l',ev.map(function(e){return h('li','',phut(e.t)+'  '+IPS[e.ip]+'  bước '+(e.b+1)+': '+d.buoc[e.b])})));dh.textContent='Đồng hồ: '+phut(t)}
  function gui(b){return function(){var a=MAY.chuoiCve(d.buoc.length,d.cua_so,ev).bao.length;ev.push({t:t,ip:ip,b:b});var c=MAY.chuoiCve(d.buoc.length,d.cua_so,ev).bao.length;nk.className='ra'+(c>a?' sai':'');nk.textContent=c>a?'LUẬT KÊU: '+IPS[ip]+' đi đủ '+d.buoc.length+' bước, đúng thứ tự, trong '+d.cua_so/60+' phút.':'Đã gửi bước '+(b+1)+' từ '+IPS[ip]+'.';t+=5;ve()}}
  var dh=h('span','mo','');el.append(h('div','hang',[h('label','tl',['Gửi từ ',h('select','',['A','B'].map(function(z){return h('option','',IPS[z],{value:z})}),{onchange:function(e){ip=e.target.value}})])].concat(d.buoc.map(function(b,i){return nut((i+1)+'. '+b,gui(i))}))),h('div','hang',[nut('Chờ 1 phút',function(){t+=60;ve()},1),nut('Chờ 6 phút',function(){t+=360;ve()},1),nut('Làm lại',function(){t=0;ev=[];nk.textContent='';ve()},1),dh]),nk,o);ve();
}
/* ---------- khởi động ---------- */
var K={dien:dien,chon:chon,xep:xep,'phong-thi':phongThi,'giai-ma':giaiMa,'siem-mini':siem,nguong:nguong,'hang-doi':hangDoi,chuoi:chuoi};
if(window.THEM){var MOI=window.THEM({h:h,nut:nut,live:live,L:L,demLai:demLai,sai:sai,saiDS:saiDS});Object.keys(MOI).forEach(function(k){K[k]=MOI[k]})}
var O=document.querySelectorAll('.thu');
if([].some.call(O,function(x){return /^(dien|chon|xep|phong-thi|nguong|terminal|tim-log|cay|email|chi-ra)$/.test(x.dataset.kieu)})){thanh=h('div','tiendo',[h('span',''),h('div','tien',h('i',''))]);var dd=document.querySelector('.dau');if(dd)dd.append(thanh)}
[].forEach.call(O,function(x){var d=JSON.parse(x.querySelector('script').textContent),t=x.querySelector('.thu-than');t.textContent='';
  try{K[x.dataset.kieu](t,d,'thu-'+TRANG+'-'+x.dataset.so,x.querySelector('.thu-dem'))}catch(e){t.append(h('p','ra sai','Ô này bị lỗi: '+e.message));if(window.console)console.error(e)}});SAN=true;
/* rê chuột vào lời giải thì sáng đúng chỗ trên ảnh, trên code */
[].forEach.call(document.querySelectorAll('.as,.ms'),function(f){f.addEventListener('mouseover',s);f.addEventListener('mouseleave',function(){s({target:f})});
  function s(e){var y=e.target.closest('[data-n]'),n=y&&f.contains(y)&&y.dataset.n!=='0'?y.dataset.n:null;[].forEach.call(f.querySelectorAll('[data-n]'),function(z){z.classList.toggle('sang',n!==null&&z.dataset.n===n)})}});
})();
