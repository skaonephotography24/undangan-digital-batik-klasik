/**
 * KONFIGURASI UNDANGAN - Tema Batik Klasik
 * Ubah semua data di sini.
 */
const CONFIG = {
  couple: {
    short: "Dimas & Sekar",
    groom: {
      name: "Dimas",
      fullName: "Dimas Arya Wibowo, S.T.",
      parents: "Putra pertama dari Bapak H. Prasetyo & Ibu Hj. Sumarni",
      instagram: "https://www.instagram.com/",
      photo: "assets/images/groom-silhouette.svg",
    },
    bride: {
      name: "Sekar",
      fullName: "Sekar Ayu Kusumawati, S.H.",
      parents: "Putri kedua dari Bapak Drs. H. Sudirman & Ibu Hj. Nurhayati",
      instagram: "https://www.instagram.com/",
      photo: "assets/images/bride-silhouette.svg",
    },
  },

  // Tanggal utama (ISO, WIB +07:00)
  eventDateISO: "2027-08-14T08:00:00+07:00",
  dateLabel: "Sabtu, 14 Agustus 2027",
  dateLabelShort: "14 . 08 . 2027",
  javaneseDateLabel: "Sabtu Kliwon, 14 Sura 1960 BE",

  heroImage: "assets/images/hero-silhouette.svg",
  coverImage: "assets/images/cover-silhouette.svg",

  greeting: {
    opening: "Sugeng Rawuh",
    subtitle: "Undangan Pernikahan",
    themeLabel: "Tema Batik Klasik",
    invitationTo: "Kepada Yth. Bapak/Ibu/Saudara/i",
    intro:
      "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan putra-putri kami.",
  },

  quote: {
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    source: "QS. Ar-Rum: 21",
  },

  events: {
    akad: {
      enabled: true,
      title: "Akad Nikah",
      day: "Sabtu",
      date: "14 Agustus 2027",
      time: "08.00 – 10.00 WIB",
      venue: "Masjid Agung Al-Ikhlas",
      address: "Jl. Ahmad Yani No. 45, Yogyakarta",
      mapsUrl: "https://maps.google.com/?q=Masjid+Agung+Al-Ikhlas+Yogyakarta",
      mapsEmbed: "https://www.google.com/maps?q=Masjid+Agung+Al-Ikhlas+Yogyakarta&output=embed",
    },
    resepsi: {
      enabled: true,
      title: "Resepsi",
      day: "Sabtu",
      date: "14 Agustus 2027",
      time: "11.00 – 14.00 WIB",
      venue: "Pendopo Graha Cendekia",
      address: "Jl. Kaliurang Km 5, Sleman, Yogyakarta",
      mapsUrl: "https://maps.google.com/?q=Pendopo+Graha+Cendekia+Sleman+Yogyakarta",
      mapsEmbed: "https://www.google.com/maps?q=Pendopo+Graha+Cendekia+Sleman+Yogyakarta&output=embed",
    },
    unduhMantu: {
      enabled: false,
      title: "Ngunduh Mantu",
      day: "Minggu",
      date: "22 Agustus 2027",
      time: "10.00 – 13.00 WIB",
      venue: "Kediaman Keluarga Pria",
      address: "Alamat lengkap",
      mapsUrl: "https://maps.google.com",
      mapsEmbed: "",
    },
  },

  story: [
    { year: "2022", title: "Awal Berjumpa", text: "Kami pertama kali berkenalan dalam sebuah kesempatan sederhana yang tak pernah kami sangka menjadi awal cerita panjang." },
    { year: "2024", title: "Menyatukan Niat", text: "Seiring waktu, kami belajar saling memahami dan memantapkan langkah untuk melangkah ke jenjang yang lebih serius." },
    { year: "2027", title: "Menuju Halal", text: "Dengan restu keluarga dan keyakinan hati, kami memutuskan untuk mengikat janji suci dalam pernikahan." },
  ],

  gallery: [
    { src: "assets/images/gallery-1.svg", caption: "Momen bersama" },
    { src: "assets/images/gallery-2.svg", caption: "Langkah berdua" },
    { src: "assets/images/gallery-3.svg", caption: "Senyum bahagia" },
    { src: "assets/images/gallery-4.svg", caption: "Cerita kami" },
  ],

  gift: {
    enabled: true,
    note: "Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun apabila berkenan memberi tanda kasih, dapat melalui:",
    banks: [
      { bank: "BCA", number: "1234567890", name: "a.n. Dimas Arya Wibowo" },
      { bank: "Mandiri", number: "0987654321", name: "a.n. Sekar Ayu Kusumawati" },
    ],
    qris: { enabled: false, image: "assets/images/qris-placeholder.svg" },
  },

  rsvp: {
    enabled: true,
    // Isi dengan URL endpoint Google Apps Script (Web App) jika ingin simpan ke Google Sheets.
    // Kosongkan "" untuk mode localStorage saja.
    endpoint: "",
  },

  music: {
    // Isi path file mp3 jika ada, contoh: "assets/music/background.mp3"
    src: "",
    autoplayOnOpen: true,
  },

  closing: {
    text: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran dan doa restunya, kami ucapkan terima kasih.",
    signature: "Kami yang berbahagia,",
    family: "Keluarga Besar Kedua Mempelai",
  },
};
