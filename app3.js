// app3.js v10 — OB'EKT TANLASH (Vrach / Dorixona)
// Tuzatishlar:
// - Yangi vrach: FIO 3 ta alohida qator, region/rayon MP niki avtomatik
// - Yangi apteka: region/rayon avtomatik, INN 9 raqam, Yuridik Nomi qo'lda
// - Filial 1 marta kiritilsa eslab qoladi
// - Vrach tanlanganda: to'liq ma'lumot (rayon, tel) ko'rinadi
// - MP menejer ismi header da chiqadi

// ── QADAM 2 ROUTING ────────────────────────────────
function renderVfStep2() {
  if (ST.visit.type === 'doctor') renderVfStep2Doctor();
  else renderVfStep2Pharmacy();
}

// ── VRACH TANLASH ───────────────────────────────────
function renderVfStep2Doctor() {
  document.getElementById('vfs2').innerHTML = `
    <div class="fg">
      <label>Vrachni qidirish (2-3 harf) <span class="req">*</span></label>
      <div class="search-wrap">
        <input id="vf-doc-q" placeholder="Familiya yoki klinika..." oninput="vfSearchDoc(this.value)" onfocus="vfSearchDoc(this.value,true)" />
      </div>
      <div id="vf-doc-res" class="slist hide"></div>
    </div>
    <div id="vf-doc-sel" class="alert alert-ok hide"></div>
    <div id="vf-add-new-link" style="margin:-4px 0 10px;font-size:13px">Vrach topilmadimi? <span style="color:var(--primary);font-weight:700;text-decoration:underline;cursor:pointer" onclick="vfOpenNewDocForm()">➕ Yangi vrach qo'shish</span></div>

    <div id="vf-new-doc-block" class="hide">
      <div class="alert alert-w">Vrach bazada topilmadi — yangi vrach ma'lumotlarini kiriting:</div>
      <div class="new-form">
        <!-- Region va rayon MP niki avtomatik chiqadi -->
        <div class="frow">
          <div class="fg">
            <label>Mintaqa (region)</label>
            <input id="nd-region" value="${ST.user.region||'Toshkent shahri'}" readonly style="background:#f0f4ff;color:var(--muted)" />
          </div>
          <div class="fg">
            <label>Tuman (rayon)</label>
            <select id="nd-dist">${vfBuildTumanOptions()}</select>
          </div>
        </div>
        <!-- FIO: 3 ta alohida qator -->
        <div class="fg">
          <label>Familiya <span class="req">*</span></label>
          <input id="nd-familiya" placeholder="Masalan: Karimov" oninput="latinOnly(this)" />
        </div>
        <div class="fg">
          <label>Ismi <span class="req">*</span></label>
          <input id="nd-ism" placeholder="Masalan: Sardor" oninput="latinOnly(this)" />
        </div>
        <div class="fg">
          <label>Sharifi <span class="req">*</span></label>
          <input id="nd-sharif" placeholder="Masalan: Aliyevich" oninput="latinOnly(this)" />
        </div>
        <div class="fg">
          <label>Ish joyi (obyekt) <span class="req">*</span></label>
          <input id="nd-obj" placeholder="Klinika / Poliklinika nomi" oninput="latinOnly(this)" />
        </div>
        <div class="fg">
          <!-- Mutaxassislik — faqat tanlash, yozish mumkin emas -->
          <label>Mutaxassisligi <span class="req">*</span></label>
          <select id="nd-spec">
            <option value="">— Tanlang —</option>
            <option>Akusher-ginekolog</option><option>Allergolog</option>
            <option>Anesteziolog-reanimatolog</option><option>Dermatolog</option>
            <option>Endokrinolog</option><option>Fizioterapevt</option><option>Flebolog</option>
            <option>Gastroenterolog</option><option>Gematolog</option><option>Genetik</option>
            <option>Gepatolog</option><option>Ginekolog</option><option>Immunolog</option>
            <option>Infeksionist</option><option>Kardiolog</option><option>Kardio-revmatolog</option>
            <option>LOR</option><option>Logoped</option><option>Mammolog</option>
            <option>Nefrolog</option><option>Neonatolog</option><option>Nevropatolog</option>
            <option>Nutritsiolog</option><option>Oftalmolog</option><option>Onkolog</option>
            <option>Ortoped-travmatolog</option><option>Pediatr</option><option>Proktolog</option>
            <option>Psixiatr</option><option>Psixolog</option><option>Pulmonolog</option>
            <option>Radiolog</option><option>Revmatolog</option><option>Stomatolog</option>
            <option>Terapevt</option><option>Toksikolog</option><option>Trixolog</option>
            <option>Urolog</option><option>Venerolog</option><option>VOP</option><option>Xirurg</option>
          </select>
        </div>
        <div class="fg">
          <label>Kategoriya</label>
          <select id="nd-cat">
            <option value="">— Tanlang —</option>
            <option>A</option><option>B</option><option>C</option>
          </select>
        </div>
        <div class="fg">
          <!-- Telefon: +998 qotirilgan, 9 ta raqam, probelsiz -->
          <label>Telefon raqami <span class="req">*</span></label>
          <div style="display:flex;align-items:center;gap:0">
            <span style="background:#eef2fb;border:1.5px solid var(--border);border-right:none;
              padding:10px 12px;border-radius:8px 0 0 8px;font-size:14px;color:var(--muted);white-space:nowrap">+998</span>
            <input id="nd-phone" type="tel" maxlength="9" placeholder="901234567"
              style="border-radius:0 8px 8px 0;border-left:none"
              oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,9)" />
          </div>
          <div id="nd-phone-err" class="hide" style="color:var(--danger);font-size:12px;margin-top:4px">
            Telefon aynan 9 ta raqamdan iborat bo'lishi kerak
          </div>
        </div>
        <button class="btn btn-ok btn-bl" onclick="vfConfirmNewDoctor()">Ma'lumotni tasdiqlash</button>
      </div>
    </div>

    <div class="btn-row">
      <button class="btn btn-o" onclick="vfShowStep(1)">← Orqaga</button>
      <button class="btn btn-p" id="vf-next2" onclick="vfStartTimer()" disabled>Vizitni boshlash ▶</button>
    </div>`;
  // Reja obyektidan kelingan bo'lsa — endi (vf-doc-q haqiqatan mavjud bo'lganda) qo'llaymiz
  if(window._pendingPlanObj){
    const objName=window._pendingPlanObj;
    window._pendingPlanObj=null;
    const normObj=s=>String(s||'').toLowerCase().replace(/["'’`ʼ.,\-№#]/g,'').replace(/\s+/g,'').trim();
    const targetNorm=normObj(objName);
    const same=d=>{const x=normObj(d.object);if(!x||!targetNorm)return false;if(x===targetNorm)return true;
      const sh=x.length<=targetNorm.length?x:targetNorm,lg=x.length<=targetNorm.length?targetNorm:x;return sh.length>=5&&lg.indexOf(sh)>=0;};
    const matches=ST.doctors.filter(d=>same(d)&&vfDocAllowed(d));
    const inp=document.getElementById('vf-doc-q');
    if(inp){
      // Reja obyekti qotiriladi: yangi vrach shu obyektga, shu viloyat/tumanga qo'shiladi
      window._planLock={object:(matches[0]&&matches[0].object)||objName, district:(matches[0]&&matches[0].district)||''};
      inp.value=objName;
      window._docSearchRes=matches;
      const resEl=document.getElementById('vf-doc-res');
      if(resEl){
        resEl.style.marginTop='10px';resEl.style.paddingTop='6px';
        resEl.innerHTML=matches.map((r,i)=>`<div class="sres-item" onclick="vfSelectDocByIdx(${i})">
          <b>${r.name}</b><br><span style="font-size:11px;color:var(--muted)">${[r.region,r.district,r.object,r.specialty].filter(Boolean).join(' · ')}</span></div>`).join('')+
          `<div class="sres-item" style="background:#eef7ff;font-weight:700;color:var(--primary)" onclick="vfAddDocToPlanObj()">➕ Shu obyektga yangi vrach qo'shish</div>`;
        showEl('vf-doc-res');
      }
    }
  }
}
function latinClean_(v){ return cyrToLat(v).replace(/[^a-zA-Z0-9' \-]/g,''); }
function vfOpenNewDocForm(){
  window._ndManual=true;
  hideEl('vf-doc-res'); showEl('vf-new-doc-block');
  const f=document.getElementById('nd-familiya'); if(f) f.focus();
}
function vfAddDocToPlanObj(){
  const L=window._planLock||{};
  hideEl('vf-doc-res');
  showEl('vf-new-doc-block');
  const o=document.getElementById('nd-obj');
  if(o){ o.value=latinClean_(L.object||''); } // oldindan to'ldiriladi, lekin o'zgartirish mumkin (qotirilmaydi)
  const d=document.getElementById('nd-dist');
  if(d&&L.district){ d.value=canonDistrict_(L.district); }
  const f=document.getElementById('nd-familiya'); if(f) f.focus();
}

function vfDocAllowed(r){
  const ownList=(ST.user.district||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
  let myRegionKey=normRegionKey(ST.user.region);
  const dk0=findRegionKeyByDistrict((ST.user.district||'').split(',')[0]);
  if(!myRegionKey)myRegionKey=dk0;
  else if(myRegionKey==='toshkent viloyati'&&dk0&&dk0!=='toshkent shahri')myRegionKey=dk0;
  if(!myRegionKey)return true; // o'zimizning hududimiz umuman aniqlanmasa — cheklamaymiz
  let rk=normRegionKey(r.region);
  const dk=findRegionKeyByDistrict(r.district);
  if(!rk)rk=dk;
  else if(rk==='toshkent viloyati'&&dk&&dk!=='toshkent shahri')rk=dk;
  if(!rk)return true; // vrach hududi aniqlanmasa ham yashirmaymiz — xodim ko'ra olsin
  return rk===myRegionKey; // faqat viloyat bo'yicha; xodimning o'z tumani ro'yxatda birinchi chiqadi
}
function vfSearchDoc(q, isFocus) {
  q = (q||'').trim();
  const dist=((ST.user.district||'').split(',')[0]||'').trim().toLowerCase();
  const sameRegion=vfDocAllowed;
  let res;
  if (q.length < 2) {
    if (!isFocus) { hideEl('vf-doc-res'); return; }
    // Fokus qilinganda, hali hech narsa yozilmagan bo'lsa — o'z rayoni vrachlarini ko'rsatamiz
    res = ST.doctors.filter(sameRegion);
  } else {
    const ql = q.toLowerCase();
    res = ST.doctors.filter(r =>
      sameRegion(r) && (
        (r.name||'').toLowerCase().includes(ql) ||
        (r.object||'').toLowerCase().includes(ql) ||
        (r.specialty||'').toLowerCase().includes(ql)
      )
    );
  }
  // O'z rayoni natijalari birinchi chiqadi
  res = res.slice().sort((a,b)=>{
    const ad=distKey_(a.district)===distKey_(dist)?0:1;
    const bd=distKey_(b.district)===distKey_(dist)?0:1;
    return ad-bd;
  }).slice(0, 10);
  window._docSearchRes = res;
  const box = document.getElementById('vf-doc-res');
  if (!res.length) {
    box.innerHTML = '<div class="sitem"><span class="sitem-meta">Topilmadi — pastda yangi vrach qo\'shing</span></div>';
    showEl('vf-new-doc-block');
  } else {
    if(!window._ndManual) hideEl('vf-new-doc-block');
    // To'liq ma'lumot: rayon, tel ko'rinadi
    box.innerHTML = res.map((r,i) => `
      <div class="sitem" onclick="vfSelectDocByIdx(${i})">
        <span class="sitem-name">${r.name}</span>
        <span class="sitem-meta">
          ${[r.region,r.district,r.object,r.specialty].filter(Boolean).join(' · ')}
          ${r.phone?'· '+r.phone:''}
          · <span class="bdg ${r.category==='A'?'bdg-g':r.category==='B'?'bdg-y':'bdg-b'}">${r.category||'—'}</span>
          · ${r.status==='Active'?'🟢':'⚪'}
        </span>
      </div>`).join('');
  }
  showEl('vf-doc-res');
}

function vfSelectDocByIdx(i) {
  const r = (window._docSearchRes||[])[i];
  if (r) vfSelectDoc(r);
}
function vfSelectDoc(r) {
  ST.visit.target = r;
  hideEl('vf-doc-res'); hideEl('vf-new-doc-block');
  document.getElementById('vf-doc-q').value = r.name;
  const noDist = !String(r.district||'').trim();
  document.getElementById('vf-doc-sel').innerHTML =
    `✅ <b>${r.name}</b> · ${r.specialty||''} · ${r.object||''} · ${r.district||''} · ${r.phone||''} · Kat: <b>${r.category||'—'}</b>` +
    (noDist ? `<div style="margin-top:10px;padding:10px;border:2px solid #d92d20;background:#fff1f0;border-radius:10px"><div style="font-size:13px;font-weight:800;color:#b42318;margin-bottom:6px">⚠ Bu vrachning tumani bazada yo'q — tumanni tanlang (majburiy) *</div>
      <select id="vf-doc-dist" onchange="vfSetDocDistrict(this.value)"><option value="">— Tumanni tanlang —</option>${vfBuildTumanOptions().replace(' selected','')}</select></div>` : '');
  showEl('vf-doc-sel');
  // Tuman bazada bo'sh bo'lsa — tanlanmaguncha davom etib bo'lmaydi (sheetsga to'liq tushishi uchun)
  document.getElementById('vf-next2').disabled = noDist;
}
function vfSetDocDistrict(v) {
  if (!ST.visit.target) return;
  ST.visit.target.district = v || '';
  const b = document.getElementById('vf-next2');
  if (b) b.disabled = !v;
}

function vfConfirmNewDoctor() {
  const familiya = cleanName(latinClean_(document.getElementById('nd-familiya')?.value));
  const ism      = cleanName(latinClean_(document.getElementById('nd-ism')?.value));
  const sharif   = cleanName(latinClean_(document.getElementById('nd-sharif')?.value));
  const obj      = cleanName(latinClean_(document.getElementById('nd-obj')?.value));
  const spec     = (document.getElementById('nd-spec')?.value||'').trim();
  const phone    = (document.getElementById('nd-phone')?.value||'').replace(/\D/g,'');

  if (!familiya||!ism||!sharif) { alert('Familiya, Ismi va Sharifi — har birini to\'ldiring!'); return; }
  if (!obj)  { alert('Ish joyini kiriting!'); return; }
  if (!spec) { alert('Mutaxassisligini tanlang!'); return; }
  if (!(document.getElementById('nd-dist')?.value||'').trim()) { alert('Tumanni ro\'yxatdan tanlang!'); return; }
  if (phone.length !== 9) {
    document.getElementById('nd-phone-err').classList.remove('hide');
    alert('Telefon aynan 9 ta raqam bo\'lishi kerak!'); return;
  }
  document.getElementById('nd-phone-err').classList.add('hide');

  const fullName = familiya + ' ' + ism + ' ' + sharif;
  const region   = (document.getElementById('nd-region')?.value||ST.user.region||'').trim();
  const district = (document.getElementById('nd-dist')?.value||ST.user.district||'').trim();
  const fullPhone = '+998' + phone;

  const newDoc = {
    id: 'NEW-'+Date.now(),
    name: fullName, familiya, ism, sharif,
    region, district, object: obj,
    specialty: spec, phone: fullPhone,
    category: document.getElementById('nd-cat')?.value||'',
    status: 'Active', _isNew: true,
  };

  showModal('Ma\'lumotni tekshiring',
    `<div class="irow"><span class="irow-l">Mintaqa</span><span class="irow-v">${region}</span></div>
     <div class="irow"><span class="irow-l">Tuman</span><span class="irow-v">${district}</span></div>
     <div class="irow"><span class="irow-l">Familiya</span><span class="irow-v">${familiya}</span></div>
     <div class="irow"><span class="irow-l">Ismi</span><span class="irow-v">${ism}</span></div>
     <div class="irow"><span class="irow-l">Sharifi</span><span class="irow-v">${sharif}</span></div>
     <div class="irow"><span class="irow-l">Ish joyi</span><span class="irow-v">${obj}</span></div>
     <div class="irow"><span class="irow-l">Mutaxassisligi</span><span class="irow-v">${spec}</span></div>
     <div class="irow"><span class="irow-l">Telefon</span><span class="irow-v">${fullPhone}</span></div>
     <div class="irow"><span class="irow-l">Kategoriya</span><span class="irow-v">${newDoc.category||'—'}</span></div>
     <p style="margin-top:10px;font-size:13px;color:var(--ok)">✅ To'g'ri bo'lsa tasdiqlang — vizit davom etadi.</p>`,
    `<button class="btn btn-o" onclick="closeModal()">← Tahrirlash</button>
     <button class="btn btn-ok" onclick='closeModal();vfFinalizeNewDoctor(${JSON.stringify(newDoc).replace(/'/g,"&apos;")})'>Ha, to'g'ri</button>`);
}

async function vfFinalizeNewDoctor(newDoc) {
  // Serverga yuborishni DARHOL boshlaymiz (pastdagi ekran amallari xato bersa ham yo'qolmasin)
  const _savePromise = apiPost({ action:'addNewDoctor', ...newDoc, empName:ST.user.name });
  ST.doctors.push(newDoc); ST.visit.target = newDoc; ST.visit.newObjData = newDoc;
  document.getElementById('vf-doc-q').value = newDoc.name;
  document.getElementById('vf-doc-sel').innerHTML = `✅ <b>${newDoc.name}</b> (yangi) · ${newDoc.object}`;
  showEl('vf-doc-sel'); hideEl('vf-new-doc-block');
  document.getElementById('vf-next2').disabled = false;
  await _savePromise;
}

// ── DORIXONA TANLASH ────────────────────────────────
const TASHKENT_SHAHAR_TUMANLAR=["Chilonzor","Yunusobod","Sergeli","Shayxontohur","Uchtepa","Keles",
  "Mirzo Ulugbek","Olmazor","Qibray","Yashnobod","Bektemir","Mirobod","Yakkasaroy","Yangihayot"];
// O'zbekistonning barcha viloyatlari/respublikasi va ularning to'liq tuman ro'yxati (#2)
const UZ_REGIONS_TUMANLAR={
  "qoraqalpogiston":["Amudaryo","Beruniy","Bo'zatov","Chimboy","Ellikqal'a","Kegeyli","Mo'ynoq","Nukus shahri","Nukus tumani","Qanliko'l","Qorao'zak","Shumanay","Taxtako'pir","Taxiatosh","To'rtko'l","Xo'jayli"],
  "andijon":["Andijon","Andijon shahri","Asaka","Baliqchi","Bo'z","Buloqboshi","Izboskan","Jalaquduq","Marhamat","Oltinko'l","Paxtaobod","Qo'rg'ontepa","Shahrixon","Ulug'nor","Xo'jaobod","Xonobod shahri"],
  "buxoro":["Buxoro","G'ijduvon","Jondor","Kogon","Olot","Peshku","Qorako'l","Qorovulbozor","Romitan","Shofirkon","Vobkent"],
  "fargona":["Bog'dod","Beshariq","Buvayda","Dang'ara","Farg'ona","Farg'ona shahri","Furqat","Marg'ilon shahri","Oltiariq","O'zbekiston","Qo'qon shahri","Qo'shtepa","Quva","Quvasoy shahri","Rishton","So'x","Toshloq","Uchko'prik","Yozyovon"],
  "jizzax":["Arnasoy","Baxmal","Do'stlik","Forish","G'allaorol","Sharof Rashidov","Mirzacho'l","Paxtakor","Yangiobod","Zafarobod","Zarbdor","Zomin"],
  "namangan":["Chortoq","Chust","Kosonsoy","Mingbuloq","Namangan","Namangan shahri","Norin","Pop","To'raqo'rg'on","Uchqo'rg'on","Uychi","Yangiqo'rg'on"],
  "navoiy":["Konimex","Karmana","Qiziltepa","Navbahor","Nurota","Tomdi","Uchquduq","Xatirchi"],
  "qashqadaryo":["Chiroqchi","Dehqonobod","G'uzor","Qamashi","Qarshi","Koson","Kasbi","Kitob","Ko'kdala","Mirishkor","Muborak","Nishon","Shahrisabz","Yakkabog'"],
  "samarqand":["Bulung'ur","Ishtixon","Jomboy","Kattaqo'rg'on","Qo'shrabot","Narpay","Nurobod","Oqdaryo","Payariq","Pastdarg'om","Paxtachi","Samarqand shahri","Toyloq","Urgut"],
  "sirdaryo":["Boyovut","Guliston","Mirzaobod","Oqoltin","Sayxunobod","Sardoba","Sirdaryo","Xovos"],
  "surxondaryo":["Angor","Bandixon","Boysun","Denov","Jarqo'rg'on","Qiziriq","Qumqo'rg'on","Muzrabot","Oltinsoy","Sariosiyo","Sherobod","Sho'rchi","Termiz","Uzun"],
  "toshkent viloyati":["Bekobod","Bo'ka","Bo'stonliq","Chinoz","Qibray","Ohangaron","Oqqo'rg'on","Parkent","Piskent","Quyichirchiq","O'rtachirchiq","Toshkent tumani","Yangiyo'l","Yuqorichirchiq","Zangiota"],
  "xorazm":["Bog'ot","Gurlan","Xonqa","Hazorasp","Xiva","Qo'shko'pir","Shovot","Tuproqqal'a","Urganch","Yangiariq","Yangibozor"],
  "toshkent shahri":TASHKENT_SHAHAR_TUMANLAR,
};
// Tuman nomini solishtirish kaliti: apostrof/bo'shliq/registrga e'tibor bermaydi;
// "Samarand shahri", "Samarqand" va "Samarqand shahri" bitta tuman hisoblanadi
function distKey_(x){
  let k=String(x||'').toLowerCase().replace(/[ʻʼ’`‘'´]/g,'').replace(/\s+/g,'');
  if(k==='samarandshahri'||k==='samarqand')k='samarqandshahri';
  return k;
}
// Ro'yxatdagi (to'g'ri yozilgan) nomni qaytaradi: "Mirzo Ulug'bek" -> "Mirzo Ulugbek"
function canonDistrict_(x){
  const k=distKey_(x);if(!k)return String(x||'').trim();
  for(const key of Object.keys(UZ_REGIONS_TUMANLAR)){
    const hit=UZ_REGIONS_TUMANLAR[key].find(t=>distKey_(t)===k);
    if(hit)return hit;
  }
  return String(x||'').trim();
}
function normRegionKey(region){
  let r=String(region||'').toLowerCase();
  if(/[а-яёқғўҳ]/.test(r)){
    if(/самарқанд|самарканд/.test(r))r='samarqand';
    else if(/қорақалпоғ|каракалпак|қорақалпоқ/.test(r))r='qoraqalpogiston';
    else if(/сирдарё|сырдарь/.test(r))r='sirdaryo';
    else if(/тошкент.*шаҳар|ташкент.*город|^ташкент$|^тошкент$/.test(r))r='toshkent shahri';
    else if(/тошкент|ташкент/.test(r))r='toshkent viloyati';
  }
  r=r.replace(/[ʻʼ’`‘]/g,"'");
  if(r.includes('toshkent')&&(r.includes('shahri')||r.includes('shahar')))return 'toshkent shahri';
  if(r.includes('toshkent'))return 'toshkent viloyati';
  if(r.includes('qoraqalpog'))return 'qoraqalpogiston';
  for(const key of Object.keys(UZ_REGIONS_TUMANLAR)){
    if(key!=='toshkent shahri'&&key!=='toshkent viloyati'&&r.includes(key))return key;
  }
  return '';
}
// Region nomi tanilmasa ham, xodimning o'z tumani qaysi viloyatga tegishli ekanini
// ro'yxatlar ichidan qidirib topadi — Toshkentga noto'g'ri qaytib ketishning oldini oladi
function findRegionKeyByDistrict(districtName){
  const d=distKey_(districtName);
  if(!d)return '';
  for(const key of Object.keys(UZ_REGIONS_TUMANLAR)){
    if(UZ_REGIONS_TUMANLAR[key].some(t=>distKey_(t)===d))return key;
  }
  return '';
}
// Toshkent shahri MP/agentlari uchun standart 14 ta tuman; viloyat xodimlari uchun
// o'zining ro'yxatdagi rayon(lar)i ko'rsatiladi (#10)
function vfBuildTumanOptions(){
  const own=(ST.user.district||'').split(',').map(s=>s.trim()).filter(Boolean);
  let regionKey=normRegionKey(ST.user.region);
  if(!regionKey&&own.length){
    // Region nomi tanilmadi — o'z tumani orqali to'g'ri viloyatni topamiz
    for(const dName of own){ const k=findRegionKeyByDistrict(dName); if(k){regionKey=k;break;} }
  }
  const regionList=UZ_REGIONS_TUMANLAR[regionKey]||TASHKENT_SHAHAR_TUMANLAR;
  // Qoraqalpog'istonda oddiy "Nukus" kerak emas — faqat "Nukus shahri" va "Nukus tumani"
  const ownF0=regionKey==='qoraqalpogiston'?own.filter(x=>x.trim().toLowerCase()!=='nukus'):own;
  const ownF=ownF0.map(canonDistrict_);
  // Bir xil tuman ikki xil yozilishda chiqmasin (kalit bo'yicha takrorlarni olib tashlaymiz)
  const _seen=new Set();
  const uniqAll=[...ownF,...regionList].filter(t=>{const k=distKey_(t);if(_seen.has(k))return false;_seen.add(k);return true;});
  const combined=uniqAll.sort((a,b)=>{
    // Qoraqalpog'istonda Nukus birinchi, qolganlari A-Z
    const na=/^nukus/i.test(a)?0:1, nb=/^nukus/i.test(b)?0:1;
    if(regionKey==='qoraqalpogiston'&&na!==nb)return na-nb;
    return a.localeCompare(b);
  });
  const myFirst=canonDistrict_(own[0]||'');
  return combined.map(t=>`<option${t===myFirst?' selected':''}>${t}</option>`).join('');
}
function renderVfStep2Pharmacy() {
  document.getElementById('vfs2').innerHTML = `
    <div class="fg">
      <label>Dorixona qidirish — INN yoki nom <span class="req">*</span></label>
      <div class="search-wrap">
        <input id="vf-pharm-q" placeholder="INN raqam yoki dorixona nomi..." oninput="vfSearchPharm(this.value)" onfocus="vfSearchPharm(this.value,true)" />
      </div>
      <div id="vf-pharm-res" class="slist hide"></div>
    </div>
    <div id="vf-pharm-sel" class="hide"></div>

    <div id="vf-new-pharm-block" class="hide">
      <div class="alert alert-w">Dorixona bazada topilmadi — yangi dorixona ma'lumotlarini kiriting:</div>
      <div class="new-form">
        <!-- Region va rayon MP niki avtomatik -->
        <div class="frow">
          <div class="fg">
            <label>Mintaqa (region)</label>
            <input id="np-region" value="${ST.user.region||'Toshkent shahri'}" readonly style="background:#f0f4ff;color:var(--muted)" />
          </div>
          <div class="fg">
            <label>Tuman (rayon)</label>
            <select id="np-dist">${vfBuildTumanOptions()}</select>
          </div>
        </div>
        <div class="fg">
          <label>INN (aynan 9 ta raqam) <span class="req">*</span></label>
          <input id="np-inn" type="number" maxlength="9" placeholder="205879265"
            oninput="vfValidateINN(this)" />
          <div id="np-inn-err" class="hide" style="color:var(--danger);font-size:12px;margin-top:4px">
            INN aynan 9 ta raqamdan iborat bo'lishi kerak!
          </div>
        </div>
        <div class="fg">
          <!-- Dorixona Yuridik Nomi — qo'lda yoziladi -->
          <label>Dorixona Yuridik Nomi <span class="req">*</span></label>
          <input id="np-name" placeholder="Masalan: DOBRIY DOKTOR AYBOLIT MCHJ" oninput="latinOnly(this)" />
        </div>
        <div class="fg">
          <label>Filial raqami <span class="req">*</span></label>
          <input id="np-branch" type="number" min="0" inputmode="numeric" placeholder="Masalan: 1, 2, 5... (yo'q bo'lsa 0)"
            oninput="this.value=this.value.replace(/[^0-9]/g,'')" />
        </div>
        <div class="fg">
          <label>ЛПР F.I.Sh (mas'ul shaxs) <span class="req">*</span></label>
          <input id="np-lpr-name" placeholder="Familiya Ismi Sharifi" oninput="latinOnly(this)" />
        </div>
        <div class="fg">
          <label>ЛПР Telefon raqami <span class="req">*</span></label>
          <div style="display:flex;align-items:center;gap:0">
            <span style="background:#eef2fb;border:1.5px solid var(--border);border-right:none;
              padding:10px 12px;border-radius:8px 0 0 8px;font-size:14px;color:var(--muted);white-space:nowrap">+998</span>
            <input id="np-lpr-phone" type="tel" maxlength="9" placeholder="901234567"
              style="border-radius:0 8px 8px 0;border-left:none"
              oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,9)" />
          </div>
        </div>
        <div class="fg">
          <label>ЛПУ (obyekt nomi) <span class="req">*</span></label>
          <input id="np-lpu" placeholder="Masalan: 6-Oilaviy Poliklinika" />
        </div>
        <button class="btn btn-ok btn-bl" onclick="vfConfirmNewPharm()">Ma'lumotni tasdiqlash</button>
      </div>
    </div>

    <div class="fg hide" id="vf-branch-block">
      <label>Tuman (rayon) <span class="req">*</span></label>
      <select id="vf-pharm-tuman" onchange="ST.visit.vals.pharmTuman=this.value;vfCheckBranchReady();">
        <option value="">— Tanlang —</option>
        ${vfBuildTumanOptions()}
      </select>
      <label style="margin-top:10px">Filial raqami <span class="req">*</span></label>
      <div id="vf-branch-known" class="alert alert-ok hide"></div>
      <div id="vf-branch-ask" class="hide">
        <input id="vf-branch-no" type="number" min="1" inputmode="numeric" placeholder="Masalan: 2 yoki 45..."
          oninput="this.value=this.value.replace(/[^0-9]/g,'');ST.visit.vals.branchNo=this.value;vfCheckBranchReady();" />
      </div>
      <div class="fg" style="margin-top:10px">
        <label>ЛПР F.I.Sh (mas'ul shaxs) <span class="req">*</span></label>
        <input id="vf-pharm-lpr-name" placeholder="Familiya Ismi Sharifi" oninput="latinOnly(this);vfCheckBranchReady();" />
      </div>
      <div class="fg">
        <label>ЛПР Telefon raqami <span class="req">*</span></label>
        <div style="display:flex;align-items:center;gap:0">
          <span style="background:#eef2fb;border:1.5px solid var(--border);border-right:none;
            padding:10px 12px;border-radius:8px 0 0 8px;font-size:14px;color:var(--muted);white-space:nowrap">+998</span>
          <input id="vf-pharm-lpr-phone" type="tel" maxlength="9" placeholder="901234567"
            style="border-radius:0 8px 8px 0;border-left:none"
            oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,9);vfCheckBranchReady();" />
        </div>
      </div>
      <div class="fg">
        <label>ЛПУ (obyekt nomi) <span class="req">*</span></label>
        <input id="vf-pharm-lpu" placeholder="Masalan: 6-Oilaviy Poliklinika" oninput="vfCheckBranchReady();" />
      </div>
    </div>

    <div class="btn-row">
      <button class="btn btn-o" onclick="vfShowStep(1)">← Orqaga</button>
      <button class="btn btn-p" id="vf-next2" onclick="vfStartTimer()" disabled>Vizitni boshlash ▶</button>
    </div>`;
}

function vfValidateINN(input) {
  const val = input.value.replace(/\D/g,'').slice(0,9);
  input.value = val;
  const err = document.getElementById('np-inn-err');
  if (err) err.classList.toggle('hide', val.length===0||val.length===9);
}

function vfSearchPharm(q, isFocus) {
  q = (q||'').trim();
  const ownD=(ST.user.district||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
  const dist=ownD[0]||'';
  const ownK=ownD.map(distKey_);
  const inOwn=r=>ownK.includes(distKey_(r.district));
  const nz=distKey_;
  const tshD=new Set(TASHKENT_SHAHAR_TUMANLAR.map(nz));
  const inTsh=r=>tshD.has(nz(r.district));
  const isTshTA=normRegionKey(ST.user.region)==='toshkent shahri';
  let res;
  if (q.length < 2) {
    if (!isFocus) { hideEl('vf-pharm-res'); return; }
    // Dorixona (yuridik shaxs) hudud bilan bog'lanmagan — bir kompaniyaning butun O'zbekiston
    // bo'ylab filiallari bo'lishi mumkin, shuning uchun hudud bo'yicha cheklamaymiz
    // Toshkent shahridagi Torgoviy agent: shahar tumanlarining HAMMASI
    if (isTshTA) res = ST.pharmacies.filter(r => inTsh(r) || inOwn(r));
    else res = ownD.length ? ST.pharmacies.filter(inOwn) : ST.pharmacies.slice();
  } else {
    const ql = q.toLowerCase();
    res = ST.pharmacies.filter(r =>
      (r.inn||'').includes(q) || (r.legalName||'').toLowerCase().includes(ql)
    );
  }
  // INN bo'yicha noyoblashtiramiz — har filial emas, har KOMPANIYA uchun 1 ta natija (#3)
  const uniqMap=new Map();
  res.forEach(r=>{ if(!uniqMap.has(r.inn)) uniqMap.set(r.inn,r); });
  res = [...uniqMap.values()].sort((a,b)=>{
    const ad=inOwn(a)?0:1;
    const bd=inOwn(b)?0:1;
    return ad-bd;
  }).slice(0, 10);
  window._pharmSearchRes = res;
  const box = document.getElementById('vf-pharm-res');
  if (!res.length) {
    box.innerHTML = '<div class="sitem"><span class="sitem-meta">Topilmadi — pastda yangi dorixona qo\'shing</span></div>';
    showEl('vf-new-pharm-block'); hideEl('vf-branch-block');
  } else {
    hideEl('vf-new-pharm-block');
    box.innerHTML = res.map((r,i) => `
      <div class="sitem" onclick="vfSelectPharmByIdx(${i})">
        <span class="sitem-name">${r.legalName}</span>
        <span class="sitem-meta">INN: ${r.inn}</span>
      </div>`).join('');
  }
  showEl('vf-pharm-res');
}

function vfSelectPharmByIdx(i) {
  const r = (window._pharmSearchRes||[])[i];
  if (r) vfSelectPharm(r);
}
function vfCheckBranchReady(){
  const tuman=document.getElementById('vf-pharm-tuman')?.value||'';
  const branch=ST.visit.vals.branchNo;
  const lprName=cleanName(document.getElementById('vf-pharm-lpr-name')?.value);
  const lprPhoneRaw=(document.getElementById('vf-pharm-lpr-phone')?.value||'').trim();
  const lpu=(document.getElementById('vf-pharm-lpu')?.value||'').trim();
  // Har bir o'zgarishda darhol ST.visit'ga yozamiz — bosqich almashsa ham yo'qolmasin
  ST.visit._lprData={
    lprName, lprPhone:lprPhoneRaw?('+998'+lprPhoneRaw):'', lpuObject:lpu,
    paymentType:ST.visit._lprData?.paymentType||'',
  };
  ST.visit.vals.pharmTuman=tuman;
  const btn=document.getElementById('vf-next2');
  if(btn) btn.disabled = !(tuman && branch && lprName && lprPhoneRaw.length===9 && lpu);
}
function vfSelectPharm(r) {
  ST.visit.target = r;
  hideEl('vf-pharm-res'); hideEl('vf-new-pharm-block');
  document.getElementById('vf-pharm-q').value = r.legalName;
  document.getElementById('vf-pharm-sel').innerHTML =
    `<div class="alert alert-ok">✅ <b>${r.legalName}</b> · INN: ${r.inn}</div>`;
  showEl('vf-pharm-sel');
  showEl('vf-branch-block');
  hideEl('vf-branch-known'); showEl('vf-branch-ask');
  const isNew=!!r._isNew;
  ST.visit.vals.branchNo = isNew?(r.branch||''):'';
  const branchInp=document.getElementById('vf-branch-no'); if(branchInp) branchInp.value=isNew?(r.branch||''):'';
  const tumanSel=document.getElementById('vf-pharm-tuman'); if(tumanSel) tumanSel.value=isNew?canonDistrict_(r.district||''):'';
  ST.visit.vals.pharmTuman = isNew?(r.district||''):'';
  // Yangi qo'shilgan dorixonada ЛПР ma'lumoti allaqachon bo'lsa — qayta so'ramaymiz
  const lprNameInp=document.getElementById('vf-pharm-lpr-name'); if(lprNameInp) lprNameInp.value=isNew?(r.lprName||''):'';
  const lprPhoneInp=document.getElementById('vf-pharm-lpr-phone'); if(lprPhoneInp) lprPhoneInp.value=isNew?(r.lprPhone||'').replace('+998',''):'';
  const lpuInp=document.getElementById('vf-pharm-lpu'); if(lpuInp) lpuInp.value=isNew?(r.lpuObject||''):'';
  vfCheckBranchReady();
}


function vfConfirmNewPharm() {
  const inn = (document.getElementById('np-inn')?.value||'').replace(/\D/g,'');
  const name = (document.getElementById('np-name')?.value||'').trim();
  const dist = (document.getElementById('np-dist')?.value||'').trim();
  const branchVal = (document.getElementById('np-branch')?.value||'').trim();
  const lprName = cleanName(document.getElementById('np-lpr-name')?.value);
  const lprPhoneRaw = (document.getElementById('np-lpr-phone')?.value||'').replace(/\D/g,'');
  const lpuObject = cleanName(document.getElementById('np-lpu')?.value);
  if (inn.length !== 9) { alert('INN aynan 9 ta raqam bo\'lishi kerak!'); return; }
  if (!name) { alert('Dorixona Yuridik Nomini kiriting!'); return; }
  if (branchVal==='') { alert('Filial raqamini kiriting (yo\'q bo\'lsa 0 yozing)!'); return; }
  if (!lprName) { alert('ЛПР F.I.Sh kiriting!'); return; }
  if (lprPhoneRaw.length !== 9) { alert('ЛПР telefon aynan 9 ta raqamdan iborat bo\'lishi kerak!'); return; }
  if (!lpuObject) { alert('ЛПУ (obyekt nomi) kiriting!'); return; }
  const lprPhone = '+998'+lprPhoneRaw;

  const region = (document.getElementById('np-region')?.value||ST.user.region||'').trim();
  const newP = { id:'NEW-'+Date.now(), region, district:dist, inn, legalName:name, branch:branchVal, lprName, lprPhone, lpuObject, _isNew:true };

  showModal('Ma\'lumotni tekshiring',
    `<div class="irow"><span class="irow-l">Mintaqa</span><span class="irow-v">${region}</span></div>
     <div class="irow"><span class="irow-l">Tuman</span><span class="irow-v">${dist}</span></div>
     <div class="irow"><span class="irow-l">INN</span><span class="irow-v">${inn}</span></div>
     <div class="irow"><span class="irow-l">Yuridik Nomi</span><span class="irow-v">${name}</span></div>
     <div class="irow"><span class="irow-l">ЛПР</span><span class="irow-v">${lprName}</span></div>
     <div class="irow"><span class="irow-l">ЛПР tel</span><span class="irow-v">${lprPhone}</span></div>
     <div class="irow"><span class="irow-l">ЛПУ</span><span class="irow-v">${lpuObject}</span></div>
     <p style="margin-top:10px;font-size:13px;color:var(--ok)">To'g'rimi?</p>`,
    `<button class="btn btn-o" onclick="closeModal()">← Tahrirlash</button>
     <button class="btn btn-ok" onclick='closeModal();vfFinalizeNewPharm(${JSON.stringify(newP).replace(/'/g,"&apos;")})'>Ha, to'g'ri</button>`);
}

async function vfFinalizeNewPharm(newP) {
  ST.pharmacies.push(newP); ST.visit.target = newP; ST.visit.newObjData = newP;
  ST.visit.vals.pharmTuman = newP.district||'';
  document.getElementById('vf-pharm-sel').innerHTML =
    `<div class="alert alert-ok">✅ <b>${newP.legalName}</b> (yangi) · ${newP.district}</div>`;
  showEl('vf-pharm-sel'); showEl('vf-branch-block');
  const tumanSel2=document.getElementById('vf-pharm-tuman'); if(tumanSel2) tumanSel2.value=newP.district||'';
  const branchVal = (newP.branch||'').toString().trim();
  if (branchVal) {
    // Filial raqami dorixona qo'shish shaklida allaqachon kiritilgan — qayta so'ramaymiz
    ST.visit.vals.branchNo = branchVal;
    document.getElementById('vf-branch-known').innerHTML = `✅ Filial raqami: <b>${branchVal}</b>`;
    showEl('vf-branch-known'); hideEl('vf-branch-ask');
  } else {
    // Bo'sh qoldirilgan — filial yo'q deb hisoblab, bazaga 0 sifatida yozamiz, qayta so'ramaymiz
    ST.visit.vals.branchNo = 0;
    hideEl('vf-branch-known'); hideEl('vf-branch-ask');
  }
  // ЛПР F.I.Sh/telefon/ЛПУ dorixona qo'shish shaklida kiritilgan — Stage 2 maydonlariga o'tkazamiz, qayta so'ramaymiz
  const lprNameInp2=document.getElementById('vf-pharm-lpr-name'); if(lprNameInp2) lprNameInp2.value=newP.lprName||'';
  const lprPhoneInp2=document.getElementById('vf-pharm-lpr-phone'); if(lprPhoneInp2) lprPhoneInp2.value=(newP.lprPhone||'').replace('+998','');
  const lpuInp2=document.getElementById('vf-pharm-lpu'); if(lpuInp2) lpuInp2.value=newP.lpuObject||'';
  vfCheckBranchReady(); // hamma maydon allaqachon to'ldirilgan — tugma darhol yoqiladi
  // Bazaga yuborish (INN + Yuridik Nomi)
  await apiPost({ action:'addNewPharmacy', ...newP, empName:ST.user.name });
}

// ── TIMER ───────────────────────────────────────────
function vfStartTimer() {
  if (!ST.visit.target) { alert('Ob\'ektni tanlang!'); return; }
  if(ST.visit.type==='pharmacy'){
    const lprPhoneRaw=(document.getElementById('vf-pharm-lpr-phone')?.value||'').replace(/\D/g,'');
    ST.visit._lprData={
      lprName:cleanName(document.getElementById('vf-pharm-lpr-name')?.value),
      lprPhone:lprPhoneRaw?('+998'+lprPhoneRaw):'',
      lpuObject:(document.getElementById('vf-pharm-lpu')?.value||'').trim(),
    };
  }
  ST.visit.timerStart = Date.now();
  vfShowStep(3);
  ST.visit.timerRef = setInterval(vfUpdateTimer, 1000);
  saveActiveVisitProgress();
}
// Tugallanmagan vizitni saqlaymiz — ilova yopilib qolsa ham vaqt to'g'ri hisoblanishi uchun (#15)
function saveActiveVisitProgress(){
  try{
    localStorage.setItem('ff_active_visit_'+ST.user.id, JSON.stringify({
      type:ST.visit.type, target:ST.visit.target, timerStart:ST.visit.timerStart,
      gpsStart:ST.visit.gpsStart, date:todayStr(),
      lprData:ST.visit._lprData||null, branchNo:ST.visit.vals?.branchNo||'', pharmTuman:ST.visit.vals?.pharmTuman||''
    }));
  }catch(e){}
}
function clearActiveVisitProgress(){
  try{ localStorage.removeItem('ff_active_visit_'+ST.user.id); }catch(e){}
}
function checkResumeActiveVisit(){
  try{
    const raw=localStorage.getItem('ff_active_visit_'+ST.user.id);
    if(!raw) return;
    const saved=JSON.parse(raw);
    if(saved.date!==todayStr()){ clearActiveVisitProgress(); return; }
    if(!confirm('Tugallanmagan vizit topildi ('+(saved.target?.name||saved.target?.legalName||'')+'). Davom etasizmi?')){
      clearActiveVisitProgress(); return;
    }
    ST.visit = { type:saved.type, target:saved.target, gpsStart:saved.gpsStart, gpsEnd:null,
      timerStart:saved.timerStart, timerRef:null,
      vals:{promoRequested:false,promaSumma:0,branchNo:saved.branchNo||'',pharmTuman:saved.pharmTuman||''},
      products:[], fotoData:null, _lprData:saved.lprData||null };
    const c=document.getElementById('visit-flow-container');
    c.innerHTML=visitFlowHTML(saved.type);
    c.scrollIntoView({behavior:'smooth'});
    vfShowStep(3);
    ST.visit.timerRef=setInterval(vfUpdateTimer,1000);
  }catch(e){}
}
function vfUpdateTimer() {
  const s = Math.floor((Date.now() - ST.visit.timerStart) / 1000);
  const el = document.getElementById('vf-timer-val');
  if (el) el.textContent = String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
  const w = document.getElementById('vf-timer-warn');
  if (w) w.classList.toggle('hide', s >= MIN_VISIT_SEC);
}

async function vfSaveBranchToBase() {
  if (ST.visit.type !== 'pharmacy' || !ST.visit.target.rowNum) return;
  const branch = ST.visit.vals.branchNo;
  if (branch && branch !== ST.visit.target.branch) {
    await apiPost({ action:'saveBranchNo', rowNum:ST.visit.target.rowNum, branchNo:branch,
      region:ST.visit.target.region||ST.user.region||'', district:ST.visit.target.district||ST.visit.vals.pharmTuman||'',
      raw:ST.visit.target.raw||(ST.visit.target.inn+' | '+ST.visit.target.legalName) });
    ST.visit.target.branch = branch;
  }
}
