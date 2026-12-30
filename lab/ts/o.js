/* Các ô thực hành riêng của khóa này: dòng lệnh, tìm log, cây tiến trình, email, chỉ dòng đáng ngờ, ca trực, ôn tập.
   thu.js gọi window.THEM(đồ nghề) để lấy về. */
window.THEM=function(T){
'use strict';
var h=T.h,nut=T.nut,live=T.live,L=T.L,demLai=T.demLai,DL=window.DL,LOI=window.LOI;
function p(c,x){return h('p',c,null,{html:x})}
/* danh sách nhiệm vụ dùng chung */
function nhiemVu(el,NV,k0,dem,cach){
  var bang=h('div','dl',null,{'aria-live':'polite'}),vua='',ol=h('ol','nvl'),I=NV.map(function(x,i){
    var gy=live('ra'),li=h('li',L.g(k0+'-'+i)?'roi':'',h('div','nv-c',null,{html:x.chu})),n=0,bg=nut('Gợi ý',function(){n++;gy.className='ra goi';if(x.goi_y&&n===1){gy.innerHTML='<b>Gợi ý.</b> '+x.goi_y;bg.textContent='Xem đáp án'}else{gy.innerHTML='<b>Đáp án.</b> <code></code>';gy.querySelector('code').textContent=x.lam;bg.hidden=true}},1);
    if(!x.goi_y)bg.textContent='Xem đáp án';li.append(h('div','hang',bg),gy);ol.append(li);
    function xong(cu){li.className='roi';bg.hidden=true;gy.className='ra dung';gy.innerHTML=x.giai||'<p><b>Đúng.</b></p>';if(!cu){L.s(k0+'-'+i,'1');vua='<div class="dl-x"><b>Đúng việc '+(i+1)+'.</b> '+(x.giai||'')+'</div>'}}
    if(L.g(k0+'-'+i))xong(1);return {li:li,xong:xong,x:x,roi:function(){return li.className==='roi'}}});
  function ve(){var a=I.filter(function(z){return z.roi()}).length;dem.textContent=a+'/'+NV.length;demLai(k0,a,NV.length);var c=I.find(function(z){return !z.roi()});I.forEach(function(z){z.li.classList.toggle('dang',z===c)});bang.innerHTML=vua+'<div class="dl-n"><b>'+(c?'Việc '+(I.indexOf(c)+1)+':':'Xong hết '+NV.length+' việc.')+'</b> '+(c?c.x.chu:'')+'</div>'}
  el.prepend(bang);el.append(ol);ve();
  return function(kq){I.forEach(function(z){if(!z.roi()&&cach(z.x,kq))z.xong()});ve()}}
/* ---------- dòng lệnh ---------- */
function terminal(el,d,k0,dem){
  function moi(){var m=new LOI.May(DL.file);if(d.dung_o)m.cd=d.dung_o;return m}
  var m=moi(),ra=h('div','vo-ra',null,{'aria-live':'polite'}),ip=h('input','',null,{type:'text',spellcheck:'false',autocomplete:'off',autocapitalize:'off','aria-label':'Gõ lệnh rồi bấm Enter'}),nh=h('span','vo-n'),vt=0,
  hop=h('div','vo',[ra,h('label','vo-d',[nh,ip])]);
  function nhac(){return m.ten+'@'+m.may+':'+m.cd.replace(m.nha,'~')+'$ '}
  function in_(c,s){ra.append(h('div',c,s))}
  var bao=function(){};
  function chay(s){in_('vo-l',nhac()+s);if(s.trim()==='clear'){ra.textContent='';return}
    var truoc=m.cd,k=m.chay(s);if(k.loi)in_('vo-x',k.loi);else if(k.ra){var D=k.ra.replace(/\n$/,'').split('\n'),ca=D.length;if(ca>300)D=D.slice(0,300);in_('vo-o',D.join('\n'));if(ca>300)in_('vo-x','(còn '+(ca-300)+' dòng nữa, đã cắt bớt cho đỡ dài)')}else if(/^(grep|uniq|sort|cut|awk|cat|head|tail)/.test(s.trim()))in_('vo-m','(không có dòng nào)');
    nh.textContent=nhac();hop.scrollTop=hop.scrollHeight;bao({s:s,ra:k.ra,loi:k.loi,cd:m.cd,truoc:truoc})}
  ip.addEventListener('keydown',function(e){
    if(e.key==='Enter'){var s=ip.value;ip.value='';chay(s);vt=m.lichsu.length}
    else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();vt=Math.max(0,Math.min(m.lichsu.length,vt+(e.key==='ArrowUp'?-1:1)));ip.value=m.lichsu[vt]||''}
    else if(e.key==='Tab'&&ip.value.trim()){var w=/(\S*)$/.exec(ip.value)[1],k=w.lastIndexOf('/'),t=k<0?'':w.slice(0,k+1),n=w.slice(k+1),LK=m.lietke(m.duong(t||'.')),C=Object.keys(LK).filter(function(x){return x.indexOf(n)===0});if(n&&C.length){e.preventDefault();if(C.length===1)ip.value=ip.value.slice(0,ip.value.length-n.length)+C[0]+(LK[C[0]]==='d'?'/':'');else in_('vo-m',C.join('   '))}}
    else if(e.key==='l'&&e.ctrlKey){e.preventDefault();ra.textContent=''}});
  hop.addEventListener('click',function(){if(!String(getSelection()))ip.focus({preventScroll:true})});
  if(d.chao)in_('vo-m',d.chao);nh.textContent=nhac();el.append(hop);
  if(d.goi)el.append(h('div','hang',[h('span','mo','Bấm để gõ hộ:')].concat(d.goi.map(function(x){return nut(x,function(){chay(x)},1)}))));
  if(d.nhiem_vu)bao=nhiemVu(el,d.nhiem_vu,k0,dem,function(x,k){if(k.loi)return false;if(x.cd)return k.cd===x.cd;var z=moi();z.cd=k.truoc;var c=z.chay(x.lam);if(c.loi){z=moi();c=z.chay(x.lam)}function g(s){return s.replace(/[ \t]+/g,' ').trim()}return c.ra!==''&&g(c.ra)===g(k.ra)});
}
/* ---------- tìm log ---------- */
var NGH={device:'tên máy tự khai',wifi:'mã Wi-Fi đã dùng',time:'giờ',source:'nguồn log',host:'máy ghi log',user:'tài khoản',src_ip:'IP nơi đi',dst_ip:'IP nơi đến',dst_port:'cổng đến',action:'kết quả',event_id:'mã sự kiện Windows',process:'chương trình',parent:'chương trình mẹ',cmdline:'câu lệnh đầy đủ',query:'tên miền được hỏi',answer:'IP trả lời',url:'đường dẫn web',status:'mã trả lời web',bytes_out:'byte gửi đi',bytes_in:'byte nhận về',message:'tóm tắt',sender:'người gửi',recipient:'người nhận',subject:'chủ đề',attachment:'file đính kèm',hash:'mã băm file',logon_type:'kiểu đăng nhập',user_agent:'trình duyệt khai báo',method:'cách gọi web',country:'nước',city:'thành phố'};
function soTo(v){return typeof v==='number'&&v>=1e6?(v/1e6).toFixed(1).replace('.',',')+' MB ('+v+')':String(v)}
function timLog(el,d,k0,dem){
  var B=d.ngay===2?DL.ev2:DL.ev,ip=h('input','',null,{type:'text',spellcheck:'false',autocomplete:'off','aria-label':'Câu tìm',placeholder:'ví dụ: source=linux action=failed',value:d.bat_dau||''}),
  sel=h('select','',[h('option','','không gom',{value:''})].concat(DL.truong.filter(function(t){return ['time','message','bytes_in','bytes_out','cmdline'].indexOf(t)<0}).map(function(t){return h('option','',t+' ('+(NGH[t]||'')+')',{value:t})})),{'aria-label':'Đếm theo'}),
  kq=h('div','tl-k',null,{tabindex:'0'}),tt=live('tl-t'),dich=h('details','tl-d',[h('summary','','Câu này viết trong Splunk và Sentinel ra sao'),h('div','')]),bao=function(){},n=0;
  function chay(){n=0;var r;tt.className='tl-t';try{r=LOI.tim(ip.value,B,DL.truong)}catch(e){tt.className='tl-t loi';tt.textContent=e.message;kq.textContent='';return}
    kq.textContent='';var g=sel.value;
    if(g){var G=LOI.gom(r,g);tt.textContent=r.length+' sự kiện, '+G.length+' giá trị '+g+' khác nhau.';var mx=G.length?G[0][1]:1;kq.append(h('table','tl-g',h('tbody','',G.slice(0,60).map(function(x){return h('tr','',[h('td','',x[0]),h('td','so',String(x[1])),h('td','th',h('i','',null,{style:'width:'+100*x[1]/mx+'%'}))])}))))}
    else{tt.textContent=r.length+' sự kiện khớp'+(r.length>50?', đang hiện 50 dòng đầu.':'.');them(r)}
    var c=LOI.dichRa(ip.value,g),b=dich.lastChild;b.textContent='';if(c)b.append(h('b','','Splunk (SPL)'),h('pre','',c.spl),h('b','','Microsoft Sentinel (KQL)'),h('pre','',c.kql));
    bao({r:r,g:g,q:ip.value})}
  function them(r){r.slice(n,n+50).forEach(function(e){kq.append(h('details','tl-e',[h('summary','',[h('time','',e.time),h('b','ng ng-'+e.source,e.source),h('span','m',e.host),h('span','c',e.message)]),h('dl','',Object.keys(e).filter(function(k){return k!=='message'}).map(function(k){return h('div','',[h('dt','',[k,h('small','',NGH[k]||'')]),h('dd','',h('button','',soTo(e[k]),{type:'button',title:'Thêm điều kiện này vào câu tìm',onclick:function(){var v=String(e[k]);ip.value=(ip.value.trim()+' '+k+'='+(/[\s()]/.test(v)?'"'+v+'"':v)).trim();sel.value='';chay();ip.focus()}}))])}))]))});
    n+=50;if(r.length>n)kq.append(h('p','hang',nut('Hiện thêm 50 dòng',function(e){e.target.parentNode.remove();them(r)},1)))}
  ip.addEventListener('keydown',function(e){if(e.key==='Enter')chay()});sel.addEventListener('change',chay);
  el.append(h('div','tl-o',[ip,h('label','tl',['Đếm theo ',sel]),nut('Tìm',chay)]));
  if(d.goi)el.append(h('div','hang',[h('span','mo','Thử:')].concat(d.goi.map(function(x){return nut(x,function(){ip.value=x;sel.value='';chay()},1)}))));
  el.append(tt,kq,dich);
  if(d.nhiem_vu)bao=nhiemVu(el,d.nhiem_vu,k0,dem,function(x,k){var a=LOI.tim(x.lam,B,DL.truong);if((x.phai||[]).some(function(z){return k.q.toLowerCase().indexOf(z)<0}))return false;return k.q.trim()!==''&&a.length===k.r.length&&a.every(function(e,i){return e===k.r[i]})&&(x.gom?k.g===x.gom:true)});
  chay();return {dat:function(q){ip.value=q;sel.value='';chay()}};
}
/* ---------- cây tiến trình ---------- */
function cay(el,d,k0,dem){
  var A=[],ct=h('div','cay-c',h('p','mo','Bấm vào một chương trình để xem chi tiết.')),chonT=null,ra=live('ra');
  function ve1(n,ul){var ck=h('input','',null,{type:'checkbox','aria-label':'Đánh dấu '+n.ten+' đáng ngờ'}),b=h('button','cay-t',[h('b','',n.ten),h('small','',n.gio)],{type:'button',onclick:function(){if(chonT)chonT.classList.remove('dang');chonT=b;b.classList.add('dang');ct.textContent='';ct.append(h('dl','',[['Chương trình',n.ten],['Lúc',n.gio],['Người chạy',n.nguoi||'lan.tran'],['Nằm ở',n.o||'không ghi'],['Câu lệnh',n.lenh||n.ten]].map(function(x){return h('div','',[h('dt','',x[0]),h('dd','',x[1])])})),n.giup?p('mo',n.giup):'')}}),
    li=h('li','',[h('div','cay-h',[h('label','tl',[ck]),b])]);A.push({n:n,ck:ck,li:li});ul.append(li);if(n.con){var u=h('ul');n.con.forEach(function(c){ve1(c,u)});li.append(u)}}
  var g=h('ul','cay-g');d.cay.forEach(function(n){ve1(n,g)});
  function kt(){var du=0,sai=0;A.forEach(function(x){var ok=x.ck.checked===!!x.n.nghi;x.li.firstChild.className='cay-h '+(x.ck.checked?(ok?'dung':'sai'):'');if(!ok){if(x.n.nghi)sai++;else du++}});
    if(!du&&!sai){L.s(k0,'1');xong()}else{ra.className='ra sai';ra.innerHTML='<p><b>Chưa đủ.</b> '+(sai?'Còn sót '+sai+' chỗ đáng ngờ. ':'')+(du?'Có '+du+' chỗ bình thường bị đánh dấu nhầm (viền đỏ). ':'')+'Xem lại ai là chương trình mẹ của ai.</p>'}}
  function xong(){A.forEach(function(x){x.ck.checked=!!x.n.nghi;x.ck.disabled=true;x.li.firstChild.className='cay-h '+(x.n.nghi?'dung':'')});bk.hidden=true;ra.className='ra dung';ra.innerHTML='<p><b>Đúng hết.</b></p>'+(d.xong||'');dem.textContent='1/1';demLai(k0,1,1)}
  var bk=nut('Kiểm tra',kt);dem.textContent='0/1';demLai(k0,0,1);el.append(h('div','cay',[g,ct]),h('p','hang',bk),ra);if(L.g(k0))xong();
}
/* ---------- soi email ---------- */
function email(el,d,k0,dem){
  var ra=live('ra'),tim=0,can=0,nhatky=h('ul','em-l'),O=h('div','em');
  function o(x,c){var b=h('button','em-o '+(c||''),null,{type:'button',html:x.chu,onclick:function(){if(b.classList.contains('dung')||b.classList.contains('sai'))return;b.classList.add(x.nghi?'dung':'sai');nhatky.append(h('li',x.nghi?'dung':'sai',null,{html:'<b>'+(x.nghi?'Đáng ngờ':'Bình thường')+'.</b> '+x.vi_sao}));if(x.nghi){tim++;ve()}}});if(x.nghi){can++;b.dataset.x='1'}return b}
  function ve(){dem.textContent=Math.min(tim,can)+'/'+can;demLai(k0,Math.min(tim,can),can);if(tim>=can){L.s(k0,'1');ra.className='ra dung';ra.innerHTML='<p><b>Tìm đủ rồi.</b></p>'+(d.xong||'')}}
  function dong(t,x){return x?h('div','em-d',[h('span','',t),o(x)]):''}
  O.append(h('div','em-dau',[dong('Từ',d.tu),dong('Trả lời về',d.tra_loi),dong('Đến',d.toi),dong('Chủ đề',d.chu_de),dong('Lúc',d.gio),dong('Xác thực',d.xac_thuc)]),h('div','em-than',d.than_thu.map(function(x){return o(x,x.kieu||'')})),d.dinh_kem?h('div','em-dk',[h('span','','Đính kèm'),o(d.dinh_kem)]):'');
  el.append(O,nhatky,ra);if(L.g(k0)){[].forEach.call(O.querySelectorAll('[data-x]'),function(b){b.click()})}ve();
}
/* ---------- chỉ ra dòng đáng ngờ ---------- */
function chiRa(el,d,k0,dem){
  var ra=live('ra'),can=d.dong.filter(function(x){return x.nghi}).length,co=0,o=h('ol','cr'),D=[];
  d.dong.forEach(function(x,i){var b=h('button','',x.chu,{type:'button',onclick:function(){if(b.className)return;b.className=x.nghi?'dung':'sai';if(x.nghi)co++;if(!b.dataset.cu){ra.className='ra '+(x.nghi?'dung':'goi');ra.innerHTML='<p><b>'+(x.nghi?'Đúng dòng cần để ý.':'Dòng này bình thường.')+'</b> '+x.vi_sao+'</p>'}
      if(co>=can){L.s(k0,'1');if(d.xong)ra.innerHTML+=d.xong;if(d.khi_xong)d.khi_xong();[].forEach.call(o.querySelectorAll('button'),function(z){z.disabled=true})}ve()}});D.push([b,x]);o.append(h('li','',b))});
  function ve(){dem.textContent=co+'/'+can;demLai(k0,co,can)}
  el.append(o,ra);if(L.g(k0))D.forEach(function(z){if(z[1].nghi)z[0].click()});ve();
}
/* ---------- tra cứu ---------- */
function traCuu(el,d){
  var ip=h('input','',null,{type:'text',spellcheck:'false','aria-label':'Tra cứu',placeholder:'IP, tên miền, mã băm, tên máy hoặc tài khoản'}),ra=live('tc-r');
  function chay(){var v=ip.value.trim().toLowerCase().replace(/@daihocfpt\.example$/,''),K=Object.keys(DL.tra),k=K.find(function(x){return x.toLowerCase()===v})||K.find(function(x){return v.length>2&&DL.tra[x].chu.toLowerCase().indexOf(v+',')===0});ra.textContent='';if(!v)return;
    if(!k){ra.append(h('p','','Không có gì về "'+ip.value.trim()+'". Không có thông tin KHÔNG có nghĩa là an toàn.'));return}
    var t=DL.tra[k],N={xau:'có tiếng xấu',nghi:'đáng ngờ',tot:'đã biết, hợp lệ','quan-trong':'tài sản quan trọng'};ra.append(h('p','tc-d',[h('b','',k),h('span','mo',t.loai),t.nhan?h('span','tag '+t.nhan,N[t.nhan]):'']),h('p','',t.chu))}
  ip.addEventListener('keydown',function(e){if(e.key==='Enter')chay()});el.append(h('div','tl-o',[ip,nut('Tra',chay)]),d&&d.goi?h('div','hang',[h('span','mo','Thử:')].concat(d.goi.map(function(x){return nut(x,function(){ip.value=x;chay()},1)}))):'',ra);
  return {dat:function(v){ip.value=v;chay()}};
}
/* ---------- ca trực ---------- */
var KL={that:'Tấn công thật',phep:'Đúng sự việc, nhưng được phép',nham:'Báo nhầm'},MU={1:'Thấp',2:'Trung bình',3:'Cao',4:'Nghiêm trọng'};
function caTruc(el,d,k0,dem){
  var CB=d.canh_bao,N=CB.length,X;try{X=JSON.parse(L.g(k0))||{}}catch(e){X={}}
  var ds=h('ol','ct-q'),gi=h('div','ct-g'),nay=null,tren=h('div','ct-t');
  function luu(){L.s(k0,JSON.stringify(X))}
  function diem(c,r){var a=r.kl===c.dung?5:(r.kl!=='that'&&c.dung!=='that'?3:0),b=c.chuyen==null||r.cd===(c.chuyen?'len':'dong')?2:0,dg=c.ly_do.filter(function(x){return x.dung}).length,ok=0,sai=0;r.ld.forEach(function(i){if(c.ly_do[i].dung)ok++;else sai++});var e=Math.max(0,Math.round((ok/dg*2-sai*.5)*2)/2);var g=kiemGhi(c,r.ghi).every(function(z){return z[1]})?1:0;return {a:a,b:b,e:e,g:g,t:a+b+e+g}}
  function kiemGhi(c,s){s=(s||'').toLowerCase();function co(L){return [].concat(L).some(function(x){return s.indexOf(String(x).toLowerCase())>=0})}return [['Có giờ (ví dụ '+c.gio.slice(0,5)+')',/\d{1,2}[:h]\d{2}/.test(s)],['Có tên máy hoặc tài khoản ('+c.may+(c.nguoi?', '+c.nguoi:'')+')',co([c.may].concat(c.nguoi||[]))],['Nói rõ chuyện gì, ít nhất 40 ký tự',s.trim().length>=40]]}
  function ve(){var x=Object.keys(X).length;dem.textContent=x+'/'+N;demLai(k0,x,N);ds.textContent='';CB.forEach(function(c,i){var r=X[c.id],b=h('button','ct-i'+(nay===i?' dang':'')+(r?' roi':''),[h('span','mu mu'+c.muc,MU[c.muc]),h('time','',c.gio),h('b','',c.ten),h('small','',c.may+(r?', đã chốt: '+KL[r.kl].toLowerCase():''))],{type:'button',onclick:function(){mo(i)}});ds.append(h('li','',b))});
    tren.textContent='';tren.append(h('span','',d.ca),h('span','',x<N?'Còn '+(N-x)+' cảnh báo chưa xử lý':'Đã xử lý hết'),x===N&&!window.KHONGLO?nut('Xem báo cáo cuối ca',baoCao):'',x?nut('Trực lại từ đầu',function(){if(confirm('Xóa hết kết quả ca này?')){X={};luu();nay=null;gi.textContent='';chao();ve()}},1):'')}
  function chao(){gi.textContent='';gi.append(h('div','ct-ch',null,{html:d.chao||'<p>Chọn một cảnh báo bên trái để bắt đầu.</p>'}))}
  function mo(i){nay=i;var c=CB[i],r=X[c.id];gi.textContent='';ve();
    var o1=h('div'),o2=h('div'),o3=h('div');
    o1.append(p('',c.tom),h('dl','ct-dl',c.chi_tiet.map(function(z){return h('div','',[h('dt','',z[0]),h('dd','',z[1])])})));
    if(d.huong_dan&&c.buoc)o1.append(h('div','ct-hd',[h('b','','Làm lần lượt:'),h('ol','',c.buoc.map(function(z){return h('li','',null,{html:z})}))]));
    timLog(o2,{bat_dau:c.tim,ngay:d.ngay},k0,dem2);traCuu(o3,{goi:c.tra});
    var T=[['Cảnh báo',o1],['Tìm log',o2],['Tra cứu',o3]],tb=h('div','ct-tab',null,{role:'tablist'}),nd=h('div','ct-nd');
    T.forEach(function(t,j){tb.append(h('button','',t[0],{type:'button',role:'tab','aria-selected':String(!j),onclick:function(e){[].forEach.call(tb.children,function(y){y.setAttribute('aria-selected','false')});e.currentTarget.setAttribute('aria-selected','true');T.forEach(function(z){z[1].hidden=z!==t})}}));t[1].hidden=!!j;nd.append(t[1])});
    gi.append(h('h3','',c.ten),tb,nd,r?xemLai(c,r):phieu(c));gi.scrollTop=0}
  var dem2={};
  function phieu(c){var ten='kl'+c.id,F=h('form','ct-p'),ra=live('ra'),ghi=h('textarea','',null,{rows:4,'aria-label':'Ghi phiếu',placeholder:'Lúc mấy giờ, máy nào, tài khoản nào, chuyện gì, bạn đã xem gì để kết luận.'}),kg=h('ul','ct-kg');
    function rd(n,v,t,s){return h('label','ct-r',[h('input','',null,{type:'radio',name:n,value:v}),h('span','',[h('b','',t),s?h('small','',s):''])])}
    function vg(){kg.textContent='';kiemGhi(c,ghi.value).forEach(function(z){kg.append(h('li',z[1]?'co':'',z[0]))})}ghi.addEventListener('input',vg);vg();
    F.append(h('p','ct-pt','Phiếu xử lý'),h('fieldset','',[h('legend','','1. Kết luận'),rd(ten,'that',KL.that,'có người làm việc xấu, dù thành công hay không'),rd(ten,'phep',KL.phep,'luật bắt đúng, nhưng người làm có quyền làm'),rd(ten,'nham',KL.nham,'chuyện luật nói không hề xảy ra')]),
      h('fieldset','',[h('legend','','2. Dựa vào đâu (chọn những ý ĐÚNG và CÓ ÍCH cho kết luận)')].concat(c.ly_do.map(function(x,j){return h('label','ct-r',[h('input','',null,{type:'checkbox',value:j}),h('span','',null,{html:x.chu})])}))),
      h('fieldset','',[h('legend','','3. Làm gì tiếp'),rd(ten+'x','dong','Đóng cảnh báo','ghi lý do, không cần ai làm thêm'),rd(ten+'x','len','Chuyển lên tầng 2 ngay','cần người có quyền xử lý hoặc điều tra sâu')]),
      h('fieldset','',[h('legend','','4. Ghi phiếu cho người sau đọc'),ghi,kg]),h('p','hang',h('button','nutb','Chốt phiếu này',{type:'submit'})),ra);
    F.addEventListener('submit',function(e){e.preventDefault();var a=F.querySelector('[name="'+ten+'"]:checked'),b=F.querySelector('[name="'+ten+'x"]:checked'),l=[].map.call(F.querySelectorAll('[type=checkbox]:checked'),function(z){return +z.value});
      if(!a||!b||!l.length){ra.className='ra sai';ra.textContent='Còn thiếu: '+[!a?'kết luận':'',!l.length?'ít nhất một lý do':'',!b?'việc làm tiếp':''].filter(Boolean).join(', ')+'.';return}
      X[c.id]={kl:a.value,cd:b.value,ld:l,ghi:ghi.value};luu();mo(nay);if(d.huong_dan||Object.keys(X).length===N)return});
    return F}
  function xemLai(c,r){var o=h('div','ct-x');if(window.KHONGLO||!d.huong_dan&&Object.keys(X).length<N){o.append(h('p','ra goi','Đã chốt phiếu này. Đáp án chỉ mở khi cả ca đạt.'),h('p','hang',nut('Sửa lại phiếu',function(){delete X[c.id];luu();mo(nay)},1)));tiep(o);return o}
    var k=diem(c,r),ok=r.kl===c.dung;o.append(h('div','ra '+(ok?'dung':'sai'),null,{html:'<p><b>'+(ok?'Kết luận đúng: ':'Bạn chọn "'+KL[r.kl]+'". Đáp án: ')+KL[c.dung]+'.</b> '+(c.chuyen==null?'Đóng hay chuyển tiếp đều chấp nhận được.':c.chuyen?'Cần chuyển lên tầng 2.':'Đóng được.')+' Điểm: '+String(k.t).replace('.',',')+'/10.</p>'+c.giai}));
    o.append(h('ul','ct-ly',c.ly_do.map(function(x,j){var ch=r.ld.indexOf(j)>=0;return h('li',x.dung?'dung':'sai',null,{html:'<b>'+(ch?'Bạn chọn. ':'')+(x.dung?'Có ích':'Không dùng được')+':</b> '+x.chu+(x.vi_sao?' <span>'+x.vi_sao+'</span>':'')})})));
    if(c.phieu_mau)o.append(h('details','',[h('summary','','Phiếu mẫu để so với phiếu của bạn'),h('p','ct-m',c.phieu_mau),r.ghi?h('p','mo','Bạn đã viết: '+r.ghi):'']));tiep(o);return o}
  function tiep(o){var j=CB.findIndex(function(c){return !X[c.id]});o.append(h('p','hang',j>=0?nut('Cảnh báo tiếp theo',function(){mo(j);gi.scrollIntoView({block:'start'})}):window.KHONGLO?h('span','','Đủ phiếu rồi. Bấm Nộp bài ở dưới cùng.'):nut('Xem báo cáo cuối ca',baoCao)))}
  function baoCao(){nay=null;ve();gi.textContent='';var t=0,sot=[],oan=[],bang=h('tbody');CB.forEach(function(c,i){var r=X[c.id],k=diem(c,r);t+=k.t;if(c.dung==='that'&&r.kl!=='that')sot.push(c);if(c.dung!=='that'&&r.kl==='that')oan.push(c);
      bang.append(h('tr',r.kl===c.dung?'':'sai',[h('td','',h('button','lk',c.ten,{type:'button',onclick:function(){mo(i)}})),h('td','',KL[r.kl]),h('td','',KL[c.dung]),h('td','so',String(k.t).replace('.',','))]))});
    var pt=Math.round(100*t/(10*N));
    gi.append(h('h3','','Báo cáo cuối ca'),h('p','ct-to',[h('b','',pt+'/100'),' điểm cả ca']),h('p','ra '+(sot.length?'sai':'dung'),sot.length?'Bạn bỏ sót '+sot.length+' vụ tấn công thật: '+sot.map(function(c){return c.ten}).join('; ')+'. Đây là lỗi nặng nhất của người trực.':'Bạn không bỏ sót vụ tấn công nào.'),
      oan.length?h('p','ra goi','Báo động oan '+oan.length+' lần: '+oan.map(function(c){return c.ten}).join('; ')+'. Tầng 2 sẽ mất công xem lại.'):'',
      h('div','bangc',h('table','',[h('thead','',h('tr','',['Cảnh báo','Bạn chốt','Đáp án','Điểm'].map(function(x){return h('th','',x)}))),bang])),d.xong?h('div','',null,{html:d.xong}):'');}
  el.append(tren,h('div','ctruc',[ds,gi]));chao();ve();
}
/* ---------- ôn câu từng sai ---------- */
function onTap(el,d,k0,dem){
  var NH=window.NGANHANG||{},K=T.saiDS().filter(function(k){return NH[k]}),i=0,ok=0,hop=h('div');dem.textContent=K.length?K.length+' câu':'';el.append(hop);
  function mot(){hop.textContent='';if(!K.length){hop.append(h('p','','Chưa có câu nào cần ôn. Khi bạn chọn sai một câu trong bài học, nó sẽ tự hiện ở đây.'));return}
    if(i>=K.length){hop.append(h('p','thu-ket','Xong lượt ôn: đúng '+ok+'/'+K.length+' câu.'),h('p','',ok<K.length?'Câu trả lời đúng đã rời khỏi danh sách. Câu còn sai thì mai quay lại làm tiếp.':'Danh sách ôn đã sạch.'),h('p','hang',nut('Ôn lại phần còn sai',function(){location.reload()},1)));return}
    var q=NH[K[i]],ra=live('ra'),ds=h('div','lua'),tiep=nut('Câu tiếp',function(){i++;mot()});tiep.hidden=true;
    q.chon.forEach(function(x,j){ds.append(h('button','lc',null,{type:'button',html:x,onclick:function(){if(!tiep.hidden)return;var t=j===q.dung;if(t){ok++;T.sai(K[i],false)}[].forEach.call(ds.children,function(b,z){b.disabled=true;if(z===q.dung)b.classList.add('dung');else if(z===j)b.classList.add('sai')});ra.className='ra '+(t?'dung':'sai');ra.innerHTML='<p><b>'+(t?'Đúng.':'Chưa đúng.')+'</b></p>'+(q.vi_sao||'');tiep.hidden=false}}))});
    hop.append(p('thu-so','Câu '+(i+1)+' trên '+K.length+', từ bài <a href="'+q.bai+'.html">'+q.ten+'</a>'),h('div','cau',null,{html:q.de}),q.ma?h('pre','ma-de',q.ma):'',ds,ra,h('p','hang',tiep))}
  mot();
}
return {terminal:terminal,'tim-log':timLog,cay:cay,email:email,'chi-ra':chiRa,'tra-cuu':traCuu,'ca-truc':caTruc,'on-tap':onTap};
};
