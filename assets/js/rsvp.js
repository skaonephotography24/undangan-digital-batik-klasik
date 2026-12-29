(() => {
  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = 'batik-klasik-rsvp';

  document.addEventListener('DOMContentLoaded', init);

  function init(){
    const form = $('rsvpForm');
    if(!form) return;

    bindCharCount();
    bindAttendanceToggle();
    renderWishes(loadWishes());

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFeedback();
      const data = getFormData();
      const err = validate(data);
      if(err){ showFeedback(err, 'error'); return; }

      const btn = $('submitRsvpBtn');
      btn.disabled = true;
      btn.textContent = 'Mengirim...';

      const entry = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2,7),
        name: data.name,
        attendance: data.attendance,
        guestCount: data.attendance === 'tidak_hadir' ? '0' : data.guestCount,
        message: data.message,
        time: new Date().toISOString()
      };

      // save local
      const list = loadWishes();
      list.unshift(entry);
      saveWishes(list);
      renderWishes(list);

      // optional endpoint
      const endpoint = (window.CONFIG?.rsvp?.endpoint || '').trim();
      if(endpoint){
        try {
          await fetch(endpoint, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry)
          });
          showFeedback('Terima kasih! Ucapan Anda berhasil dikirim.', 'success');
        } catch(err){
          showFeedback('Ucapan tersimpan di perangkat ini, namun gagal mengirim ke server.', 'error');
        }
      } else {
        showFeedback('Terima kasih! Ucapan Anda tersimpan.', 'success');
      }

      form.reset();
      $('charCount').textContent = '0';
      // keep name if came from query
      const params = new URLSearchParams(window.location.search);
      const to = (params.get('to') || '').trim();
      if(to) $('guestNameInput').value = to;
      toggleGuestCount();

      btn.disabled = false;
      btn.textContent = 'Kirim Ucapan';
    });
  }

  function getFormData(){
    return {
      name: ($('guestNameInput').value || '').trim(),
      attendance: $('attendanceInput').value || '',
      guestCount: $('guestCountInput').value || '1',
      message: ($('messageInput').value || '').trim()
    };
  }

  function validate(d){
    if(!d.name) return 'Nama wajib diisi.';
    if(d.name.length < 2) return 'Nama terlalu pendek.';
    if(!d.attendance) return 'Pilih konfirmasi kehadiran.';
    if(!d.message) return 'Ucapan/doa wajib diisi.';
    if(d.message.length < 3) return 'Ucapan terlalu pendek.';
    return '';
  }

  function bindCharCount(){
    const ta = $('messageInput');
    const counter = $('charCount');
    if(!ta || !counter) return;
    ta.addEventListener('input', () => { counter.textContent = String(ta.value.length); });
  }

  function bindAttendanceToggle(){
    const sel = $('attendanceInput');
    if(!sel) return;
    sel.addEventListener('change', toggleGuestCount);
    toggleGuestCount();
  }
  function toggleGuestCount(){
    const sel = $('attendanceInput');
    const field = $('guestCountField');
    if(!sel || !field) return;
    field.style.display = sel.value === 'tidak_hadir' ? 'none' : '';
  }

  function showFeedback(msg, type){
    const el = $('formFeedback');
    if(!el) return;
    el.textContent = msg;
    el.className = 'form-feedback ' + (type === 'success' ? 'is-success' : 'is-error');
  }
  function clearFeedback(){
    const el = $('formFeedback');
    if(!el) return;
    el.textContent = '';
    el.className = 'form-feedback';
  }

  function loadWishes(){
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch(e){ return []; }
  }
  function saveWishes(list){
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0,100))); } catch(e){}
  }

  function renderWishes(list){
    const wrap = $('wishesList');
    const count = $('wishesCount');
    if(count) count.textContent = list.length + ' ucapan';
    if(!wrap) return;
    if(!list.length){
      wrap.innerHTML = '<div class="wishes-empty">Belum ada ucapan. Jadilah yang pertama mengirim doa.</div>';
      return;
    }
    wrap.innerHTML = list.map(item => {
      const badge = badgeFor(item.attendance);
      const when = fmtTime(item.time);
      const meta = [when, item.attendance !== 'tidak_hadir' && item.guestCount ? item.guestCount + ' tamu' : ''].filter(Boolean).join(' • ');
      return `
        <article class="wish-card">
          <div class="wish-top">
            <div>
              <p class="wish-name">${esc(item.name)}</p>
              <p class="wish-meta">${esc(meta)}</p>
            </div>
            <span class="wish-badge ${esc(item.attendance)}">${esc(badge)}</span>
          </div>
          <p class="wish-message">${esc(item.message)}</p>
        </article>
      `;
    }).join('');
  }

  function badgeFor(v){
    if(v === 'hadir') return 'Hadir';
    if(v === 'tidak_hadir') return 'Tidak Hadir';
    return 'Belum Pasti';
  }
  function fmtTime(iso){
    try{
      const d = new Date(iso);
      if(isNaN(d)) return '';
      return d.toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' });
    }catch(e){ return ''; }
  }
  function esc(s){ return String(s||'').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
})();
