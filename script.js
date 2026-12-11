(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* ===== KONFIGURASI ===== */
const WA='6285100147499',TO='r.darmawan@compotec.net';
const FORM_ENDPOINT='';            // isi URL Formspree dsb. agar form kirim langsung
const PRODUCT_PER_VIEW_MOBILE=2;   // jumlah produk terlihat saat di HP
const AUTO_EVERY=3800,AUTO_RESUME=2500; // interval slide otomatis & diam setelah klik/geser manual, lalu lanjut jalan lagi (ms)
const IMG=['foldable-fork-spoon','pipet-drop','pot-urin','bush-diaphragm','cover-shoulder','caps'];
const MAPQ={f:'PT Compotec International, Jl. Neglasari 2 No. 6, Ciparigi, Bogor Utara, Kota Bogor 16157',o:'Business Park Kebon Jeruk, Jl. Raya Meruya Ilir No. 88, Jakarta Barat 11620'};
/* Opsional: tempel link embed dari Google Maps (Share > Embed a map > src) supaya titik pasti tepat. Kosongkan kalau tidak dipakai. */
const MAPEMBED={f:'',o:''};

/* ===== TEKS (EN / ID) – detail produk bisa diedit di sini ===== */
const T={
en:{n_home:'Home',pcta_t:'Need a custom component? We manufacture to your drawings and specifications.',pcta_b:'Contact us',e_about:'Company Profile',e_fac:'Facilities',e_prod:'Products',e_contact:'Get in touch',ct_intro:'Send us your product inquiry or drawings and our team will get back to you with a quotation.',ct_t:'Send us a message',c_em:'Email',h_cap:'Injection molding facility, Bogor',
ab_k1:'Established',ab_v1:'1994, privately owned',ab_k2:'Business',ab_v2:'Plastic and synthetic rubber components; injection molding and mold making',ab_k3:'Materials',ab_v3:'Commodity, engineering and high-performance plastics; thermoplastic rubber',ab_k4:'Certification',ab_v4:'ISO 9001:2015 · GMP · Halal',ab_k5:'Locations',ab_v5:'Factory in Bogor, office in Jakarta',
pc1:'Household',pc2:'Healthcare',pc3:'Healthcare',pc4:'Industrial',pc5:'Housing',pc6:'Packaging',ft_c:'Contact',ft_r:'All rights reserved.',n_about:'About Us',n_fac:'Facility',n_prod:'Product',n_contact:'Contact Us',
h_tag:'Plastic & synthetic rubber components since 1994',h_title:'Precision injection molding, built in Bogor.',h_sub:'From mold design to finished components, we deliver to international quality standards.',h_cta1:'View products',h_cta2:'Contact us',
a_h:'Three decades of precision manufacturing.',a_p1:'PT. Compotec International is a private-owned manufacturer of plastic and synthetic rubber components, founded in 1994.',a_p2:'With more than 30 years of experience in injection molding and mold making, we design, develop and produce components in commodity, engineering and high-performance plastics, as well as thermoplastic rubber.',a_p3:'As an ISO 9001:2015, GMP and Halal certified company, we continuously improve our quality management system.',
s1:'Year founded',s2:'Years of experience',s3:'Certifications: ISO 9001:2015, GMP, Halal',pr_h:'Product range',pr_s:'Share of our products by industry sector.',pr_1:'Packaging',pr_2:'Automotive',pr_3:'Industrial',pr_4:'Electrical & Electronic',v_h:'Company overview',v_yt:'Watch on YouTube',v_play:'Play video',
f_h:'Our facility',f1:'Plastics injection molding',f1d:'Injection molding machines running commodity to high-performance resins.',f2:'Mold shop',f2d:'CNC machining for in-house mold production.',f3:'Clean room',f3d:'Controlled production area for hygiene-sensitive components.',f4:'Product development & design',f4d:'3D design of parts and molds before any steel is cut.',
p_h:'Product portfolio',p_sub:'Components made to customer drawings and specifications.',more:'View details',
p1:'Foldable Fork & Spoon',p1d:'Compact foldable cutlery, injection molded for everyday and travel use.',p1x:'Foldable, space-saving design|Lightweight molded plastic|Available in several colors',
p2:'Pipet Drop',p2d:'Dropper pipettes with caps and bulbs in assorted colors, available individually packed.',p2x:'Dropper assembly with colored cap|For use with dropper bottles|Individually packed option',
p3:'Urine Pot',p3d:'Clear sample containers with screw caps, suitable for laboratory and healthcare use.',p3x:'Transparent body for easy visual check|Screw cap closure|White and yellow cap colors',
p4:'Bush Diaphragm',p4d:'Precision molded bush and diaphragm components made to customer drawings.',p4x:'Made to customer drawings|Precision molded|Inspected under our quality system',
p5:'Cover Shoulder',p5d:'Molded housing cover with push-button insert, produced in multiple parts and colors.',p5x:'Multi-part molded assembly|Contrasting button insert|Colors made to order',
p6:'Caps',p6d:'Caps and closures in a wide range of colors, in clear and solid finishes.',p6x:'Wide color selection|Clear and solid finishes|Made to your specification',
sp_l1:'Manufacturer',sp_v1:'PT. Compotec International (since 1994)',sp_l2:'Quality',sp_v2:'ISO 9001:2015, GMP, Halal',sp_l3:'Order',sp_v3:'Made to customer drawings & specifications',
pm_q:'Request a quote',pm_w:'Ask via WhatsApp',q_pre:'I would like to request a quotation for: ',
c_h:'Contact us',c_f:'Factory',c_o:'Office',fm_n:'Name',fm_e:'Email',fm_c:'Company',fm_p:'Phone / WhatsApp',fm_m:'Message',fm_s:'Send message',fm_w:'Send via WhatsApp',v_req:'This field is required.',v_mail:'Enter a valid email address.',ok:'Thank you. We will reply soon.',sending:'Sending…',fail:'Could not send. Please try WhatsApp or email.',mail_open:'Opening your email app…',
wa_t:'Chat with us',wa_msg:'Hello PT. Compotec International, I would like to inquire about your products.',wa_prod:'Hello, I am interested in: '},
id:{n_home:'Beranda',pcta_t:'Butuh komponen sesuai kebutuhan Anda? Kami memproduksi sesuai gambar dan spesifikasi Anda.',pcta_b:'Hubungi kami',e_about:'Profil Perusahaan',e_fac:'Fasilitas',e_prod:'Produk',e_contact:'Hubungi kami',ct_intro:'Kirimkan kebutuhan produk atau gambar Anda, tim kami akan menghubungi Anda dengan penawaran.',ct_t:'Kirim pesan kepada kami',c_em:'Email',h_cap:'Fasilitas injection molding, Bogor',
ab_k1:'Berdiri',ab_v1:'1994, kepemilikan saham pribadi',ab_k2:'Bidang usaha',ab_v2:'Komponen plastik dan karet sintetis; injection molding dan pembuatan mold',ab_k3:'Material',ab_v3:'Plastik komoditas, teknik dan performa tinggi; karet termoplastik',ab_k4:'Sertifikasi',ab_v4:'ISO 9001:2015 · GMP · Halal',ab_k5:'Lokasi',ab_v5:'Pabrik di Bogor, kantor di Jakarta',
pc1:'Rumah tangga',pc2:'Kesehatan',pc3:'Kesehatan',pc4:'Industri',pc5:'Housing',pc6:'Kemasan',ft_c:'Kontak',ft_r:'Hak cipta dilindungi.',n_about:'Tentang Kami',n_fac:'Fasilitas',n_prod:'Produk',n_contact:'Kontak',
h_tag:'Komponen plastik & karet sintetis sejak 1994',h_title:'Injection molding presisi, dari Bogor.',h_sub:'Dari desain mold hingga komponen jadi, kami memasok dengan standar kualitas internasional.',h_cta1:'Lihat produk',h_cta2:'Hubungi kami',
a_h:'Tiga dekade manufaktur presisi.',a_p1:'PT. Compotec International adalah perusahaan dengan kepemilikan saham pribadi yang memproduksi komponen plastik dan karet sintetis sejak tahun 1994.',a_p2:'Dengan pengalaman lebih dari 30 tahun di bidang injection molding dan pembuatan mold, kami mendesain, mengembangkan dan memproduksi komponen dari plastik komoditas, plastik teknik dan plastik performa tinggi, serta karet termoplastik.',a_p3:'Sebagai perusahaan bersertifikat ISO 9001:2015, GMP dan Halal, kami terus meningkatkan sistem manajemen mutu secara berkesinambungan.',
s1:'Tahun berdiri',s2:'Tahun pengalaman',s3:'Sertifikasi: ISO 9001:2015, GMP, Halal',pr_h:'Rentang produk',pr_s:'Porsi produk kami berdasarkan sektor industri.',pr_1:'Kemasan',pr_2:'Otomotif',pr_3:'Industrial',pr_4:'Elektrikal & Elektronik',v_h:'Profil perusahaan',v_yt:'Tonton di YouTube',v_play:'Putar video',
f_h:'Fasilitas kami',f1:'Injection molding plastik',f1d:'Mesin injeksi untuk resin komoditas hingga performa tinggi.',f2:'Mold shop',f2d:'Permesinan CNC untuk produksi mold sendiri.',f3:'Clean room',f3d:'Area produksi terkontrol untuk komponen yang sensitif terhadap higienitas.',f4:'Pengembangan & desain produk',f4d:'Desain 3D part dan mold sebelum proses pembuatan dimulai.',
p_h:'Portofolio produk',p_sub:'Komponen dibuat sesuai gambar dan spesifikasi pelanggan.',more:'Lihat detail',
p1:'Sendok Garpu Lipat',p1d:'Sendok dan garpu lipat yang ringkas, hasil injection molding untuk penggunaan harian dan bepergian.',p1x:'Desain lipat hemat tempat|Plastik cetak yang ringan|Tersedia dalam beberapa warna',
p2:'Pipet Tetes',p2d:'Pipet tetes dengan tutup dan karet dalam beragam warna, tersedia dengan kemasan satuan.',p2x:'Rakitan pipet dengan tutup berwarna|Untuk botol tetes|Opsi kemasan satuan',
p3:'Pot Urin',p3d:'Wadah sampel bening dengan tutup ulir, cocok untuk laboratorium dan layanan kesehatan.',p3x:'Badan transparan, mudah diperiksa|Tutup ulir|Tutup warna putih dan kuning',
p4:'Bush Diaphragm',p4d:'Komponen bush dan diafragma presisi, dibuat sesuai gambar pelanggan.',p4x:'Sesuai gambar pelanggan|Cetakan presisi|Diperiksa dalam sistem mutu kami',
p5:'Cover Shoulder',p5d:'Cover housing hasil molding dengan sisipan tombol, terdiri dari beberapa part dan warna.',p5x:'Rakitan molding multi-part|Sisipan tombol kontras|Warna sesuai pesanan',
p6:'Tutup (Caps)',p6d:'Tutup dan penutup dalam beragam warna, dengan hasil akhir bening maupun solid.',p6x:'Pilihan warna beragam|Hasil akhir bening dan solid|Sesuai spesifikasi Anda',
sp_l1:'Produsen',sp_v1:'PT. Compotec International (sejak 1994)',sp_l2:'Mutu',sp_v2:'ISO 9001:2015, GMP, Halal',sp_l3:'Pemesanan',sp_v3:'Sesuai gambar & spesifikasi pelanggan',
pm_q:'Minta penawaran',pm_w:'Tanya via WhatsApp',q_pre:'Saya ingin meminta penawaran untuk: ',
c_h:'Hubungi kami',c_f:'Pabrik',c_o:'Kantor',fm_n:'Nama',fm_e:'Email',fm_c:'Perusahaan',fm_p:'Telepon / WhatsApp',fm_m:'Pesan',fm_s:'Kirim pesan',fm_w:'Kirim via WhatsApp',v_req:'Kolom ini wajib diisi.',v_mail:'Masukkan alamat email yang valid.',ok:'Terima kasih. Kami akan segera membalas.',sending:'Mengirim…',fail:'Gagal mengirim. Silakan gunakan WhatsApp atau email.',mail_open:'Membuka aplikasi email Anda…',
wa_t:'Chat dengan kami',wa_msg:'Halo PT. Compotec International, saya ingin bertanya tentang produk Anda.',wa_prod:'Halo, saya tertarik dengan produk: '}};
var pie=null;let lang='id';const t=k=>T[lang][k]||'';
const MQ=matchMedia('(max-width:760px)'),RM=matchMedia('(prefers-reduced-motion:reduce)');
const main=$('#main'),pm=$('#pm');let pk=0,fk=0;

/* ===== SLIDER (otomatis ke kiri + geser/panah manual, jeda sebentar setelah manual) ===== */
class Slider{
 constructor(root,o){this.r=root;this.o={pv:()=>1,every:AUTO_EVERY,resume:AUTO_RESUME,change(){},...o};
  this.vp=root.querySelector('.s-viewport');this.tr=root.querySelector('.s-track');this.all=[...this.tr.children];
  this.on=0;this.busy=0;this.hov=0;this.vis=1;this.moved=0;this.step=0;this.bind()}
 bind(){const vp=this.vp;let x0=0,dx=0,drag=0,id=0;
  vp.addEventListener('pointerdown',e=>{if(!this.on||this.busy||e.button>0)return;drag=1;id=e.pointerId;x0=e.clientX;dx=0;this.moved=0;clearTimeout(this.timer)});
  vp.addEventListener('pointermove',e=>{if(!drag)return;dx=e.clientX-x0;
   if(!this.moved&&Math.abs(dx)>6){this.moved=1;try{vp.setPointerCapture(id)}catch(_){}this.tr.style.transition='none'}
   if(this.moved){dx=Math.max(-this.step,Math.min(this.step,dx));this.tr.style.transform=`translateX(${-this.step+dx}px)`}});
  const end=()=>{if(!drag)return;drag=0;
   if(this.moved){if(Math.abs(dx)>this.step*.22)this.go(dx<0?1:-1);else{this.tr.style.transition='transform .3s';this.tr.style.transform=`translateX(${-this.step}px)`}}
   this.sched(this.o.resume)};
  vp.addEventListener('pointerup',end);vp.addEventListener('pointercancel',end);
  vp.addEventListener('click',e=>{if(this.moved){e.stopPropagation();e.preventDefault();this.moved=0}},true);
  this.r.querySelector('.prev')?.addEventListener('click',()=>this.man(-1));
  this.r.querySelector('.next')?.addEventListener('click',()=>this.man(1));
  new IntersectionObserver(([e])=>this.vis=e.isIntersecting).observe(this.r)}
 start(){if(this.on)return;this.on=1;this.tr.prepend(this.tr.lastElementChild);this.relayout();this.o.change(this.cur(),0);this.sched(this.o.every)}
 stop(){this.on=0;clearTimeout(this.timer);clearTimeout(this.fin);this.busy=0;this.all.forEach(e=>this.tr.appendChild(e));this.tr.style.transform=this.tr.style.transition=''}
 relayout(){if(!this.on)return;this.r.style.setProperty('--pv',this.o.pv());const tr=this.tr;
  this.step=tr.children[0].offsetWidth+(parseFloat(getComputedStyle(tr).columnGap)||0);tr.style.transition='none';tr.style.transform=`translateX(${-this.step}px)`}
 cur(){return +this.tr.children[1].dataset.k}
 go(d){if(!this.on||this.busy)return;this.busy=1;const tr=this.tr;
  tr.style.transition='transform .65s cubic-bezier(.65,0,.25,1)';tr.style.transform=`translateX(${-this.step*(1+d)}px)`;
  this.o.change(+tr.children[d>0?2:0].dataset.k,1);
  this.fin=setTimeout(()=>{tr.style.transition='none';d>0?tr.append(tr.firstElementChild):tr.prepend(tr.lastElementChild);tr.style.transform=`translateX(${-this.step}px)`;this.busy=0},690)}
 man(d){this.go(d);this.sched(this.o.resume)}
 jump(k){if(!this.on||this.busy)return;const tr=this.tr;tr.style.transition='none';let g=0;
  while(+tr.children[1].dataset.k!==k&&g++<30)tr.append(tr.firstElementChild);tr.style.transform=`translateX(${-this.step}px)`;this.o.change(k,1);this.sched(this.o.resume)}
 sched(ms){clearTimeout(this.timer);if(!this.on||RM.matches)return;
  this.timer=setTimeout(()=>{if(this.vis&&!document.hidden&&!$('dialog[open]'))this.go(1);this.sched(this.o.every)},ms)}
}

/* ===== Facility: carousel + teks di bawah ===== */
function setCap(k,anim){fk=k;const c=$('.cap-in');
 const f=()=>{$('#ft').textContent=t('f'+(k+1));$('#fd').textContent=t('f'+(k+1)+'d');$$('#fdots button').forEach((b,i)=>b.classList.toggle('on',i===k));c.classList.remove('sw')};
 if(anim){c.classList.add('sw');setTimeout(f,200)}else f()}
const fac=new Slider($('.fv'),{change:setCap});
for(let i=0;i<4;i++){const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(i+1));b.onclick=()=>fac.jump(i);$('#fdots').append(b)}
fac.start();

/* ===== Product: grid 3 kolom di desktop, slider di HP ===== */
const ps=new Slider($('#ps'),{pv:()=>PRODUCT_PER_VIEW_MOBILE,every:3200});
const sync=()=>MQ.matches?ps.start():ps.stop();
MQ.addEventListener('change',sync);sync();
addEventListener('resize',()=>{fac.relayout();ps.relayout()});

/* ===== Popup detail produk ===== */
function fillPM(k){pk=k;const n=k+1,name=t('p'+n);
 $('#pmi').src=`images/product-${IMG[k]}.jpg`;$('#pmi').alt=name;$('#pmt').textContent=name;$('#pmd').textContent=t('p'+n+'d');
 $('#pml').innerHTML=t('p'+n+'x').split('|').map(s=>`<li>${s}</li>`).join('');
 $('#pms').innerHTML=[1,2,3].map(i=>`<div><dt>${t('sp_l'+i)}</dt><dd>${t('sp_v'+i)}</dd></div>`).join('');
 $('#pmw').href=`https://wa.me/${WA}?text=${encodeURIComponent(t('wa_prod')+name)}`}
function openPM(k){fillPM(k);pm.showModal();document.documentElement.classList.add('lock')}
$$('.pcard').forEach(c=>{const k=+c.dataset.k;c.onclick=()=>openPM(k);c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPM(k)}}});
pm.addEventListener('close',()=>document.documentElement.classList.remove('lock'));
pm.addEventListener('click',e=>{if(e.target===pm)pm.close()});
$('.x').onclick=()=>pm.close();
$('#pmq').onclick=e=>{e.preventDefault();pm.close();$('#fm').value=t('q_pre')+t('p'+(pk+1));$('#contact').scrollIntoView({behavior:'smooth'})};

/* ===== Video YouTube (baru dimuat saat diklik, jadi web tetap ringan) ===== */
const yt=$('#yt');
if(yt){yt.querySelector('.vid-btn').addEventListener('click',()=>{const f=document.createElement('iframe');
 f.src='https://www.youtube-nocookie.com/embed/'+yt.dataset.id+'?autoplay=1&rel=0&playsinline=1';f.title='COMPOTEC overview 2019';
 f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
 yt.replaceChildren(f)})}

/* ===== Bahasa ===== */
function setLang(l){lang=l;document.documentElement.lang=l;
 $$('[data-i]').forEach(e=>{const v=t(e.dataset.i);if(v)e.textContent=v});
 $$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
 $$('.dots a').forEach((a,i)=>a.dataset.label=$$('nav a')[i].textContent);
 $('#waf').href=`https://wa.me/${WA}?text=${encodeURIComponent(t('wa_msg'))}`;
 setCap(fk,0);if(pm.open)fillPM(pk);
 pie&&pie.sync();try{localStorage.setItem('lang',l)}catch(e){}}
$$('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
let sl='id';try{sl=localStorage.getItem('lang')||'id'}catch(e){}setLang(sl);

/* ===== Pie interaktif: hover / sentuh / keyboard, dan bergerak sendiri saat dibiarkan ===== */
(()=>{const box=$('#dn');if(!box)return;
 const segs=$$('#dn .seg'),rows=$$('.leg li'),P=[70,15,10,5],pE=$('#dn-p'),nE=$('#dn-n'),wrap=$('.pr-in');
 let cur=0,hold=0,vis=1,shown=P[0],raf=0,rt;
 const tween=to=>{cancelAnimationFrame(raf);if(RM.matches){shown=to;pE.textContent=to+'%';return}
  const from=shown,t0=performance.now();
  (function f(n){const k=Math.min(1,(n-t0)/380),e=1-Math.pow(1-k,3);shown=Math.round(from+(to-from)*e);pE.textContent=shown+'%';if(k<1)raf=requestAnimationFrame(f)})(t0)};
 const show=k=>{cur=k;segs.forEach((s,i)=>s.classList.toggle('on',i===k));rows.forEach((r,i)=>r.classList.toggle('on',i===k));
  nE.textContent=rows[k].querySelector('span').textContent;wrap.classList.add('hv');tween(P[k])};
 const pin=k=>{clearTimeout(rt);hold=1;show(k)};
 const free=()=>{clearTimeout(rt);rt=setTimeout(()=>hold=0,2500)};
 [...segs,...rows].forEach(el=>{const k=+el.dataset.k;
  el.addEventListener('mouseenter',()=>pin(k));el.addEventListener('mouseleave',free);
  el.addEventListener('focus',()=>pin(k));el.addEventListener('blur',free);
  el.addEventListener('click',()=>{pin(k);free()})});
 new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(box);
 setInterval(()=>{if(!hold&&vis&&!document.hidden&&!RM.matches)show((cur+1)%P.length)},2800);
 pie={sync:()=>show(cur)};show(0)})();

/* ===== Menu, scroll animasi, menu aktif ===== */
const nav=$('#nav'),links=$$('nav a,.dots a'),secs=$$('section');let last=0,D=1;
$('#bg').onclick=()=>nav.classList.toggle('open');
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.style.setProperty('--d',D);e.target.classList.toggle('in',e.isIntersecting)}),{root:main,rootMargin:'-15% 0px -15% 0px',threshold:0});
secs.forEach(s=>io.observe(s));
function act(){const m=innerHeight/2,s=secs.find(x=>{const r=x.getBoundingClientRect();return r.top<=m&&r.bottom>m});if(s)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+s.id))}
const hd=$('header');
const START_YEAR=2026,Y=new Date().getFullYear();
$('#yr').textContent=Y>START_YEAR?`${START_YEAR}–${Y}`:START_YEAR;
function onScroll(){const y=main.scrollTop,dy=y-last;if(Math.abs(dy)>3){D=dy>0?1:-1;last=y}
 hd.classList.toggle('solid',y>40);
 act()}
main.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ===== Peta ===== */
function setMap(k){const q=encodeURIComponent(MAPQ[k]);$('#mframe').src=MAPEMBED[k]||'https://www.google.com/maps?q='+q+'&output=embed';$('#mlink').href='https://www.google.com/maps/search/?api=1&query='+q;$$('.mtabs button').forEach(b=>b.classList.toggle('on',b.dataset.m===k))}
$$('.mtabs button').forEach(b=>b.onclick=()=>setMap(b.dataset.m));setMap('f');

/* ===== Form kontak ===== */
const cf=$('#cf'),fs=$('#fs');
function check(){let ok=true;cf.querySelectorAll('[required]').forEach(i=>{const e=i.parentNode.querySelector('.err');let m='';
 if(!i.value.trim())m=t('v_req');else if(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value))m=t('v_mail');
 e.textContent=m;i.classList.toggle('bad',!!m);if(m)ok=false});return ok}
function body(){const f=new FormData(cf);return `${t('fm_n')}: ${f.get('name')}\n${t('fm_e')}: ${f.get('email')}\n${t('fm_c')}: ${f.get('company')||'-'}\n${t('fm_p')}: ${f.get('phone')||'-'}\n\n${f.get('message')}`}
cf.addEventListener('submit',async ev=>{ev.preventDefault();if(cf.website.value)return;if(!check()){cf.querySelector('.bad').focus();return}
 if(FORM_ENDPOINT){fs.textContent=t('sending');try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:new FormData(cf)});if(!r.ok)throw 0;cf.reset();fs.textContent=t('ok')}catch(e){fs.textContent=t('fail')}}
 else{fs.textContent=t('mail_open');location.href='mailto:'+TO+'?subject='+encodeURIComponent('Website inquiry – '+cf.name.value)+'&body='+encodeURIComponent(body())}});
})();