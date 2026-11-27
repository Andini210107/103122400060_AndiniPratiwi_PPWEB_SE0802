import { useMemo, useState } from 'react';

const dataAwal = [
  { id: 'm-1', nama: 'Ani', nim: '10121001', kelas: 'TI-2A', hadir: true },
  { id: 'm-2', nama: 'Budi', nim: '10121002', kelas: 'TI-2B', hadir: false },
  { id: 'm-3', nama: 'Citra', nim: '10121003', kelas: 'TI-2A', hadir: false },
];

const formKosong = { nama: '', nim: '', kelas: '' };

function RingkasanPeserta({ total, hadir, belumHadir, hasil }) {
  const ringkasan = [
    { label: 'Total peserta', angka: total, warna: 'biru' },
    { label: 'Hadir', angka: hadir, warna: 'hijau' },
    { label: 'Belum hadir', angka: belumHadir, warna: 'jingga' },
    { label: 'Hasil ditampilkan', angka: hasil, warna: 'ungu' },
  ];

  return (
    <section className="summary-grid" aria-label="Ringkasan peserta">
      {ringkasan.map((item) => (
        <article className={`summary-card ${item.warna}`} key={item.label}>
          <p>{item.label}</p>
          <strong>{item.angka}</strong>
        </article>
      ))}
    </section>
  );
}

function FormPeserta({ nilai, setNilai, saatSubmit, modeEdit, saatBatal, pesan }) {
  function ubahInput(event) {
    const { name, value } = event.target;
    setNilai((sebelumnya) => ({ ...sebelumnya, [name]: value }));
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">DATA PESERTA</span>
          <h2>{modeEdit ? 'Edit peserta' : 'Form peserta'}</h2>
        </div>
        {modeEdit && <span className="edit-label">Mode edit</span>}
      </div>
      <form onSubmit={saatSubmit}>
        <div className="form-field">
          <label htmlFor="nama">Nama mahasiswa</label>
          <input id="nama" name="nama" type="text" placeholder="Masukkan nama lengkap" value={nilai.nama} onChange={ubahInput} autoComplete="off" />
        </div>
        <div className="form-field">
          <label htmlFor="nim">NIM</label>
          <input id="nim" name="nim" type="text" inputMode="numeric" placeholder="8 digit NIM" value={nilai.nim} onChange={ubahInput} autoComplete="off" />
        </div>
        <div className="form-field">
          <label htmlFor="kelas">Kelas</label>
          <select id="kelas" name="kelas" value={nilai.kelas} onChange={ubahInput}>
            <option value="">Pilih kelas</option>
            <option value="TI-2A">TI-2A</option>
            <option value="TI-2B">TI-2B</option>
          </select>
        </div>
        {pesan && <p className="form-message" role="alert">{pesan}</p>}
        <div className="form-actions">
          <button className="button primary" type="submit">{modeEdit ? 'Simpan perubahan' : 'Tambah peserta'}</button>
          {modeEdit && <button className="button secondary" type="button" onClick={saatBatal}>Batal</button>}
        </div>
      </form>
    </section>
  );
}

function FilterPeserta({ pencarian, setPencarian, filterKelas, setFilterKelas }) {
  return (
    <section className="panel filter-panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">CARI DATA</span>
          <h2>Temukan peserta</h2>
        </div>
        <span className="search-icon" aria-hidden="true">⌕</span>
      </div>
      <div className="form-field">
        <label htmlFor="pencarian">Pencarian nama atau NIM</label>
        <input id="pencarian" type="search" placeholder="Contoh: Budi atau 10121002" value={pencarian} onChange={(event) => setPencarian(event.target.value)} />
      </div>
      <div className="form-field">
        <label htmlFor="filterKelas">Filter kelas</label>
        <select id="filterKelas" value={filterKelas} onChange={(event) => setFilterKelas(event.target.value)}>
          <option value="Semua kelas">Semua kelas</option>
          <option value="TI-2A">TI-2A</option>
          <option value="TI-2B">TI-2B</option>
        </select>
      </div>
      <p className="helper-text">Pencarian dan filter hanya mengubah daftar yang terlihat.</p>
    </section>
  );
}

function ItemPeserta({ peserta, saatEdit, saatHapus, saatUbahHadir }) {
  return (
    <article className="participant-row">
      <div className="participant-main">
        <div className="avatar" aria-hidden="true">{peserta.nama.trim().charAt(0).toUpperCase()}</div>
        <div className="participant-info">
          <h3>{peserta.nama}</h3>
          <p>{peserta.nim}</p>
          <span className="class-tag">{peserta.kelas}</span>
        </div>
      </div>
      <div className="participant-status">
        <span className={`status ${peserta.hadir ? 'present' : 'absent'}`}>
          <span className="status-dot" />{peserta.hadir ? 'Hadir' : 'Belum hadir'}
        </span>
      </div>
      <div className="participant-actions">
        <button className="button small outline" type="button" onClick={() => saatEdit(peserta)}>Edit</button>
        <button className={`button small ${peserta.hadir ? 'warning' : 'success'}`} type="button" onClick={() => saatUbahHadir(peserta.id)}>
          {peserta.hadir ? 'Batalkan hadir' : 'Tandai hadir'}
        </button>
        <button className="button small danger-outline" type="button" onClick={() => saatHapus(peserta.id)}>Hapus</button>
      </div>
    </article>
  );
}

function DaftarPeserta({ peserta, semuaKosong, saatEdit, saatHapus, saatUbahHadir }) {
  return (
    <section className="panel list-panel">
      <div className="section-heading list-heading">
        <div>
          <span className="eyebrow">DAFTAR PESERTA</span>
          <h2>Peserta praktikum</h2>
        </div>
        <span className="list-count">{peserta.length} peserta</span>
      </div>
      {peserta.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">{semuaKosong ? '＋' : '⌕'}</div>
          <h3>{semuaKosong ? 'Belum ada peserta.' : 'Peserta tidak ditemukan.'}</h3>
          <p>{semuaKosong ? 'Tambahkan peserta melalui form di atas.' : 'Coba kata kunci lain atau ubah filter kelas.'}</p>
        </div>
      ) : (
        <div className="participant-list">
          {peserta.map((item) => (
            <ItemPeserta key={item.id} peserta={item} saatEdit={saatEdit} saatHapus={saatHapus} saatUbahHadir={saatUbahHadir} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function App() {
  const [peserta, setPeserta] = useState(dataAwal);
  const [nilaiForm, setNilaiForm] = useState(formKosong);
  const [idEdit, setIdEdit] = useState(null);
  const [pencarian, setPencarian] = useState('');
  const [filterKelas, setFilterKelas] = useState('Semua kelas');
  const [pesan, setPesan] = useState('');

  const daftarTerlihat = useMemo(() => {
    const kata = pencarian.trim().toLocaleLowerCase();
    return peserta.filter((item) => {
      const cocokKata = item.nama.toLocaleLowerCase().includes(kata) || item.nim.toLocaleLowerCase().includes(kata);
      const cocokKelas = filterKelas === 'Semua kelas' || item.kelas === filterKelas;
      return cocokKata && cocokKelas;
    });
  }, [peserta, pencarian, filterKelas]);

  const totalHadir = peserta.filter((item) => item.hadir).length;
  const totalBelumHadir = peserta.length - totalHadir;

  function resetForm() {
    setNilaiForm(formKosong);
    setIdEdit(null);
    setPesan('');
  }

  function simpanPeserta(event) {
    event.preventDefault();
    const nama = nilaiForm.nama.trim();
    const nim = nilaiForm.nim.trim();
    const kelas = nilaiForm.kelas;

    if (nama.length < 3) {
      setPesan('Nama wajib diisi dan minimal 3 karakter.');
      return;
    }
    if (!/^\d{8}$/.test(nim)) {
      setPesan('NIM wajib terdiri dari tepat 8 digit angka.');
      return;
    }
    if (!kelas) {
      setPesan('Silakan pilih kelas terlebih dahulu.');
      return;
    }
    const nimDipakai = peserta.some((item) => item.nim === nim && item.id !== idEdit);
    if (nimDipakai) {
      setPesan('NIM sudah digunakan peserta lain. Silakan periksa kembali.');
      return;
    }

    if (idEdit) {
      setPeserta((sebelumnya) => sebelumnya.map((item) => item.id === idEdit ? { ...item, nama, nim, kelas } : item));
    } else {
      const idBaru = `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setPeserta((sebelumnya) => [...sebelumnya, { id: idBaru, nama, nim, kelas, hadir: false }]);
    }
    resetForm();
  }

  function mulaiEdit(item) {
    setIdEdit(item.id);
    setNilaiForm({ nama: item.nama, nim: item.nim, kelas: item.kelas });
    setPesan('');
    document.getElementById('nama')?.focus();
  }

  function hapusPeserta(id) {
    setPeserta((sebelumnya) => sebelumnya.filter((item) => item.id !== id));
    if (idEdit === id) resetForm();
  }

  function ubahKehadiran(id) {
    setPeserta((sebelumnya) => sebelumnya.map((item) => item.id === id ? { ...item, hadir: !item.hadir } : item));
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-inner">
          <div className="brand-mark" aria-hidden="true">MP</div>
          <div>
            <p className="hero-kicker">PRAKTIKUM PEMROGRAMAN WEB</p>
            <h1>Manajemen Peserta Praktikum</h1>
            <p className="hero-description">Kelola data peserta dan pantau kehadiran dalam satu tempat.</p>
          </div>
        </div>
      </header>

      <div className="content-wrap">
        <RingkasanPeserta total={peserta.length} hadir={totalHadir} belumHadir={totalBelumHadir} hasil={daftarTerlihat.length} />

        <div className="top-grid">
          <FormPeserta nilai={nilaiForm} setNilai={setNilaiForm} saatSubmit={simpanPeserta} modeEdit={Boolean(idEdit)} saatBatal={resetForm} pesan={pesan} />
          <FilterPeserta pencarian={pencarian} setPencarian={setPencarian} filterKelas={filterKelas} setFilterKelas={setFilterKelas} />
        </div>

        <DaftarPeserta peserta={daftarTerlihat} semuaKosong={peserta.length === 0} saatEdit={mulaiEdit} saatHapus={hapusPeserta} saatUbahHadir={ubahKehadiran} />
        <footer className="footer">Modul 06 · React Dasar <span>Data tersimpan selama aplikasi berjalan.</span></footer>
      </div>
    </main>
  );
}
