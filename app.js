(function () {
  'use strict';

  var WA_NUMBER = '6285293598919';
  var WA_BASE = 'https://wa.me/' + WA_NUMBER;

  var ARMADA = [
    {
      id: 'new-avanza',
      nama: 'New Avanza',
      kategori: 'reguler',
      badge: 'Reguler Harian',
      status: 'Ready setiap hari',
      hargaLabel: 'Rp 300.000',
      satuan: '/ penumpang',
      info: 'Pekalongan ⇄ Jakarta • Door-to-door • Bisa kirim paket',
      catatan: 'Konfirmasi jadwal & tarif final via WA',
      img: 'assets/images/new-avanza.png'
    },
    {
      id: 'calya',
      nama: 'Calya',
      kategori: 'reguler',
      badge: 'Reguler Harian',
      status: 'Ready setiap hari',
      hargaLabel: 'Rp 300.000',
      satuan: '/ penumpang',
      info: 'Pekalongan ⇄ Jakarta • Door-to-door • Bisa kirim paket',
      catatan: 'Konfirmasi jadwal & tarif final via WA',
      img: 'assets/images/calya.png'
    },
    {
      id: 'luxio',
      nama: 'Luxio',
      kategori: 'reguler',
      badge: 'Reguler Harian',
      status: 'Ready setiap hari',
      hargaLabel: 'Rp 300.000',
      satuan: '/ penumpang',
      info: 'Pekalongan ⇄ Jakarta • Kabin lega • Bisa kirim paket',
      catatan: 'Konfirmasi jadwal & tarif final via WA',
      img: 'assets/images/luxio.png'
    },
    {
      id: 'avanza-veloz',
      nama: 'Avanza Veloz',
      kategori: 'reguler',
      badge: 'Reguler Harian',
      status: 'Ready setiap hari',
      hargaLabel: 'Rp 300.000',
      satuan: '/ penumpang',
      info: 'Pekalongan ⇄ Jakarta • Door-to-door • Bisa kirim paket',
      catatan: 'Konfirmasi jadwal & tarif final via WA',
      img: 'assets/images/avanza-veloz.png'
    },
    {
      id: 'toyota-hiace',
      nama: 'Toyota Hiace',
      kategori: 'hiace',
      badge: 'Rombongan / Carter',
      status: 'Konfirmasi kapasitas di WA',
      hargaLabel: 'Rp 1.500.000',
      satuan: '/ carter',
      info: 'Pekalongan ⇄ Jakarta • Grup / rombongan • Door-to-door',
      catatan: 'Cek ketersediaan & kapasitas via WA',
      img: 'assets/images/hiace.png'
    }
  ];

  function renderCards(filter) {
    var grid = document.getElementById('armada-grid');
    var empty = document.getElementById('armada-empty');
    if (!grid) return;

    var list = (!filter || filter === 'all')
      ? ARMADA
      : ARMADA.filter(function (item) { return item.kategori === filter; });

    grid.innerHTML = list.map(function (item) {
      var waText = encodeURIComponent(
        'Halo Putra Bungsu Trans, saya mau booking ' + item.nama + ' (' + item.hargaLabel + ') rute Pekalongan ⇄ Jakarta.'
      );
      return (
        '<article class="armada-card-pro">' +
          '<div class="armada-media">' +
            '<img src="' + item.img + '" alt="' + item.nama + '" data-img="' + item.img + '" data-nama="' + item.nama + '" class="js-lihat-foto absolute inset-0 w-full h-full object-cover cursor-pointer">' +
            '<span class="relative z-10 inline-block mt-3 ml-3 text-[11px] font-extrabold px-3 py-1 rounded-full bg-[#0F172A] text-[#FBBF24] border border-white/25 shadow pointer-events-none">' + item.badge + '</span>' +
            '<button type="button" data-img="' + item.img + '" data-nama="' + item.nama + '" class="js-lihat-foto absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-black/70 hover:bg-black/85 text-white border border-white/20 transition">' +
              '<i class="fa-solid fa-magnifying-glass-plus"></i> Lihat Foto' +
            '</button>' +
          '</div>' +
          '<div class="p-4 flex-1 flex flex-col justify-between gap-4">' +
            '<div>' +
              '<div class="flex items-start justify-between gap-2">' +
                '<h3 class="text-[17px] font-extrabold text-slate-900">' + item.nama + '</h3>' +
                '<span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 shrink-0">' + item.status + '</span>' +
              '</div>' +
              '<p class="mt-2 text-[12.5px] text-slate-600 leading-relaxed">' + item.info + '</p>' +
              '<div class="mt-3 pt-3 border-t border-slate-100 flex items-baseline justify-between gap-2">' +
                '<div>' +
                  '<span class="text-[20px] font-extrabold text-slate-900">' + item.hargaLabel + '</span>' +
                  '<span class="text-[12px] text-slate-500 ml-1">' + item.satuan + '</span>' +
                '</div>' +
              '</div>' +
              '<p class="mt-1 text-[11px] text-slate-400">' + item.catatan + '</p>' +
            '</div>' +
            '<div class="grid grid-cols-2 gap-2">' +
              '<a href="' + WA_BASE + '?text=' + waText + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[13px] py-2.5 px-3 min-h-[44px]">' +
                '<i class="fa-brands fa-whatsapp"></i> Booking WA' +
              '</a>' +
              '<button type="button" data-armada="' + item.nama + '" class="js-pilih-card inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-extrabold text-[13px] py-2.5 px-3 min-h-[44px]">' +
                'Pilih di Form' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    if (empty) empty.classList.toggle('hidden', list.length > 0);
  }

  function initTabs() {
    var tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        renderCards(tab.getAttribute('data-filter'));
      });
    });
  }

  function initFaq() {
    document.querySelectorAll('.faq-item').forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var open = item.classList.contains('is-open');
        document.querySelectorAll('.faq-item').forEach(function (el) { el.classList.remove('is-open'); });
        if (!open) item.classList.add('is-open');
      });
    });
  }

  function initForm() {
    var form = document.getElementById('booking-form');
    var tanggal = document.getElementById('tanggal');
    if (tanggal) {
      var now = new Date();
      tanggal.min = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    }

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.js-pilih-card');
      if (!btn) return;
      var sel = document.getElementById('armada');
      if (sel) sel.value = btn.getAttribute('data-armada');
      var booking = document.getElementById('booking');
      if (booking) booking.scrollIntoView({ behavior: 'smooth' });
    });

    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nama = (document.getElementById('nama').value || '').trim();
      var kotaAsal = document.getElementById('kota-asal').value;
      var kotaTujuan = document.getElementById('kota-tujuan').value;
      var layanan = document.getElementById('layanan').value;
      var armada = document.getElementById('armada').value;
      var tgl = document.getElementById('tanggal').value;
      var jumlah = (document.getElementById('jumlah').value || '').trim();
      var jemput = (document.getElementById('jemput').value || '').trim();
      var tujuan = (document.getElementById('tujuan').value || '').trim();

      if (!nama || !kotaAsal || !kotaTujuan || !layanan || !armada || !tgl || !jumlah) return;

      var lines = [
        'Halo *Putra Bungsu Trans*, saya ingin booking travel.',
        'Nama: ' + nama,
        'Rute: ' + kotaAsal + ' → ' + kotaTujuan,
        'Layanan: ' + layanan,
        'Armada: ' + armada,
        'Tanggal: ' + tgl,
        'Jumlah: ' + jumlah
      ];
      if (jemput) lines.push('Titik Jemput: ' + jemput);
      if (tujuan) lines.push('Titik Tujuan: ' + tujuan);

      window.open(WA_BASE + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener,noreferrer');
    });
  }

  function initLightbox() {
    var modal = document.getElementById('lightbox-modal');
    var imgEl = document.getElementById('lightbox-img');
    var titleEl = document.getElementById('lightbox-title');
    if (!modal || !imgEl) return;

    function closeLightbox() {
      modal.classList.add('hidden');
      document.body.classList.remove('modal-open');
      imgEl.src = '';
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('.js-lihat-foto');
      if (trigger) {
        imgEl.src = trigger.getAttribute('data-img') || '';
        imgEl.alt = trigger.getAttribute('data-nama') || 'Foto Armada';
        if (titleEl) titleEl.textContent = trigger.getAttribute('data-nama') || '';
        modal.classList.remove('hidden');
        document.body.classList.add('modal-open');
        return;
      }
      if (e.target.closest('[data-close-lightbox]') || e.target === modal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeLightbox();
      }
    });
  }

  var KOTA_LIST = [
    'Pekalongan', 'Batang', 'Pemalang', 'Tegal', 'Kendal', 'Weleri', 'Semarang', 'Demak', 'Pati', 'Cirebon', 'Indramayu',
    'Solo', 'Boyolali', 'Sragen', 'Klaten', 'Jogja', 'Ngawi', 'Madiun', 'Magetan', 'Ponorogo',
    'Jakarta', 'Bekasi', 'Cikarang', 'Karawang', 'Depok', 'Bogor', 'Cibubur', 'Cibinong', 'Citeureup', 'Cileungsi', 'Ciawi',
    'Tangerang', 'BSD', 'Poris', 'Karawaci', 'Cikupa', 'Balaraja', 'Bitung', 'Pasar Kemis', 'Bandara Soetta',
    'Muara Baru', 'Muara Angke', 'Grogol', 'Kalideres',
    'Lainnya (tulis di titik jemput/tujuan)'
  ];

  function setupCombobox(searchId, hiddenId, listId) {
    var searchEl = document.getElementById(searchId);
    var hiddenEl = document.getElementById(hiddenId);
    var listEl = document.getElementById(listId);
    if (!searchEl || !hiddenEl || !listEl) return;

    function renderList(query) {
      var q = (query || '').trim().toLowerCase();
      var matches = KOTA_LIST.filter(function (k) {
        return !q || k.toLowerCase().indexOf(q) !== -1;
      });
      if (!matches.length) {
        listEl.innerHTML = '<div class="px-3 py-2 text-xs text-slate-500">Gunakan: "<strong>' + (query || '') + '</strong>"</div>';
      } else {
        listEl.innerHTML = matches.map(function (k) {
          return '<button type="button" class="combobox-item" data-val="' + k + '"><span>' + k + '</span></button>';
        }).join('');
      }
      listEl.classList.remove('hidden');
    }

    searchEl.addEventListener('focus', function () { renderList(searchEl.value); });
    searchEl.addEventListener('input', function () {
      hiddenEl.value = searchEl.value.trim();
      renderList(searchEl.value);
    });

    listEl.addEventListener('click', function (e) {
      var item = e.target.closest('.combobox-item');
      if (!item) return;
      var val = item.getAttribute('data-val') || '';
      searchEl.value = val;
      hiddenEl.value = val;
      listEl.classList.add('hidden');
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('#' + listId) && e.target !== searchEl) {
        listEl.classList.add('hidden');
      }
    });
  }

  function initComboboxes() {
    setupCombobox('kota-asal-search', 'kota-asal', 'kota-asal-list');
    setupCombobox('kota-tujuan-search', 'kota-tujuan', 'kota-tujuan-list');

    var swapBtn = document.getElementById('swap-kota');
    if (swapBtn) {
      swapBtn.addEventListener('click', function () {
        var s1 = document.getElementById('kota-asal-search');
        var h1 = document.getElementById('kota-asal');
        var s2 = document.getElementById('kota-tujuan-search');
        var h2 = document.getElementById('kota-tujuan');
        if (!s1 || !h1 || !s2 || !h2) return;
        var tmpS = s1.value, tmpH = h1.value;
        s1.value = s2.value; h1.value = h2.value;
        s2.value = tmpS; h2.value = tmpH;
      });
    }
  }

  function init() {
    renderCards('all');
    initTabs();
    initFaq();
    initForm();
    initComboboxes();
    initLightbox();
    var yr = document.getElementById('year');
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
