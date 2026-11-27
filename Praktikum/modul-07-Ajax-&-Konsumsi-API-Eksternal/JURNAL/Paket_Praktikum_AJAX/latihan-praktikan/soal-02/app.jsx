const {useState,useEffect}=React;

function AplikasiRegistrasi(){
 const [peserta,setPeserta]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
 const [skenario,setSkenario]=useState("berhasil"),[ulang,setUlang]=useState(0);
 const [nama,setNama]=useState(""),[email,setEmail]=useState(""),[errorForm,setErrorForm]=useState("");
 const [mengirim,setMengirim]=useState(false),[hasilPost,setHasilPost]=useState(null),[errorPost,setErrorPost]=useState("");

 // Effect GET otomatis saat mount dan setiap skenario/permintaan ulang berubah.
 useEffect(()=>{
  const controller=new AbortController();let aktif=true;
  const cfg={
   berhasil:{url:"/api/users?delay=1000",timeout:5000},
   kosong:{url:"/api/users?mode=empty&delay=1000",timeout:5000},
   error:{url:"/api/users?mode=error&delay=1000",timeout:5000},
   timeout:{url:"/api/users?delay=2500",timeout:700}
  }[skenario];
  async function ambil(){
   setLoading(true);setError("");setPeserta([]);
   try{
    const response=await axios.get(cfg.url,{timeout:cfg.timeout,signal:controller.signal});
    if(aktif)setPeserta(Array.isArray(response.data)?response.data:[]);
   }catch(err){
    if(aktif&&!axios.isCancel(err)&&err.code!=="ERR_CANCELED"){
     if(err.code==="ECONNABORTED"||err.code==="ETIMEDOUT")setError(`Request timeout. Batas waktu ${cfg.timeout} ms terlampaui.`);
     else if(err.response)setError(`Gagal memuat peserta: HTTP ${err.response.status} — ${err.response.data?.message||err.response.statusText}.`);
     else setError("Gagal terhubung ke server. Pastikan server praktikum berjalan.");
    }
   }finally{if(aktif)setLoading(false);}
  }
  ambil();
  return()=>{aktif=false;controller.abort();};
 },[skenario,ulang]);

 function validasi(){
  if(!nama.trim())return "Nama wajib diisi dan tidak boleh hanya berisi spasi.";
  if(nama.trim().length>80)return "Nama maksimal 80 karakter.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))return "Format email tidak valid. Contoh: nama@example.com.";
  return "";
 }
 async function kirim(event){
  event.preventDefault();setErrorForm("");setHasilPost(null);setErrorPost("");
  const pesan=validasi();if(pesan){setErrorForm(pesan);return;}
  setMengirim(true);
  try{
   const response=await axios.post("/api/users",{name:nama.trim(),email:email.trim()},{headers:{"Content-Type":"application/json"},timeout:5000});
   setHasilPost({status:response.status,...response.data});
  }catch(err){
   if(err.response)setErrorPost(`Pendaftaran gagal: HTTP ${err.response.status} — ${err.response.data?.message||err.response.statusText}.`);
   else if(err.code==="ECONNABORTED")setErrorPost("Pengiriman melewati batas waktu. Coba lagi.");
   else setErrorPost("Tidak dapat mengirim pendaftaran. Periksa koneksi ke server.");
  }finally{setMengirim(false);}
 }

 return <div className="grid">
  <section className="card" aria-busy={loading}><h2>Daftar peserta</h2>
   <div className="row"><div><label htmlFor="skenario">Skenario GET</label>
    <select id="skenario" value={skenario} onChange={e=>setSkenario(e.target.value)}>
     <option value="berhasil">Berhasil</option><option value="kosong">Data kosong</option><option value="error">Error HTTP</option><option value="timeout">Timeout</option>
    </select></div><button className="secondary" disabled={loading} onClick={()=>setUlang(n=>n+1)}>Muat ulang</button></div>
   <p className={`status ${error?"error":""}`} role="status" aria-live="polite">{loading?"Memuat daftar peserta...":error||(peserta.length?`Berhasil memuat ${peserta.length} peserta.`:"Data peserta kosong.")}</p>
   {!loading&&!error&&peserta.length>0&&<ul>{peserta.map(user=><li key={user.id}><strong>{user.name}</strong><div className="email">{user.email}</div></li>)}</ul>}
  </section>
  <section className="card"><h2>Formulir pendaftaran</h2><p className="muted">POST hanya simulasi; data tidak ditambahkan ke daftar GET.</p>
   <form onSubmit={kirim} noValidate>
    <label htmlFor="nama">Nama</label><input id="nama" value={nama} onChange={e=>setNama(e.target.value)} maxLength="80" placeholder="Contoh: Rina Praktikan"/>
    <label htmlFor="email">Email</label><input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} maxLength="120" placeholder="nama@example.com"/>
    <p className="field-error" role="alert">{errorForm}</p><button type="submit" disabled={mengirim}>{mengirim?"Mengirim...":"Kirim pendaftaran"}</button>
   </form>
   {errorPost&&<p className="status error" role="alert">{errorPost}</p>}
   {hasilPost&&<div><p><span className="badge">HTTP {hasilPost.status} · POST berhasil</span></p><h3>Response pendaftaran</h3><pre>{JSON.stringify({id:hasilPost.id,name:hasilPost.name,email:hasilPost.email,simulated:hasilPost.simulated},null,2)}</pre><p className="success">Simulasi berhasil, data tidak disimpan.</p></div>}
  </section>
 </div>;
}
ReactDOM.createRoot(document.getElementById("root")).render(<AplikasiRegistrasi />);