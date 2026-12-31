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
      img: 'assets/images/new-avanza.jpg',
      fallbackImg: 'assets/images/new-avanza.svg'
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
      img: 'assets/images/calya.jpg',
      fallbackImg: 'assets/images/calya.svg'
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
      img: 'assets/images/luxio.jpg',
      fallbackImg: 'assets/images/luxio.svg'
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
      img: 'assets/images/avanza-veloz.jpg',
      fallbackImg: 'assets/images/avanza-veloz.svg'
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
      img: 'assets/images/toyota-hiace.jpg',
      fallbackImg: 'assets/images/toyota-hiace.svg'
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
            '<img src="' + item.img + '" alt="' + item.nama + '" class="absolute inset-0 w-full h-full object-cover" onerror="this.onerror=null;this.src=\'' + item.fallbackImg + '\';">' +
            '<span class="relative z-10 inline-block mt-3 ml-3 text-[11px] font-extrabold px-3 py-1 rounded-full bg-[#0F172A] text-[#FBBF24] border border-white/25 shadow">' + item.badge + '</span>' +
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
      var rute = document.getElementById('rute').value;
      var layanan = document.getElementById('layanan').value;
      var armada = document.getElementById('armada').value;
      var tgl = document.getElementById('tanggal').value;
      var jumlah = (document.getElementById('jumlah').value || '').trim();
      var jemput = (document.getElementById('jemput').value || '').trim();
      var tujuan = (document.getElementById('tujuan').value || '').trim();

      if (!nama || !rute || !layanan || !armada || !tgl || !jumlah) return;

      var lines = [
        'Halo *Putra Bungsu Trans*, saya ingin booking travel.',
        'Nama: ' + nama,
        'Rute: ' + rute,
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

  function init() {
    renderCards('all');
    initTabs();
    initFaq();
    initForm();
    var yr = document.getElementById('year');
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
