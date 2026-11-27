// Aktivitas lokal tidak bergantung pada request sehingga tetap interaktif saat loading.
const catatan=document.querySelector("#catatan");
const hitunganEl=document.querySelector("#hitungan");
document.querySelector("#waktu-awal").textContent=new Date().toLocaleString("id-ID",{dateStyle:"full",timeStyle:"medium"});
let hitungan=0;
document.querySelector("#tambah-hitungan").addEventListener("click",()=>{hitungan++;hitunganEl.textContent=hitungan;});

// XHR asynchronous untuk pengumuman.
const tombolPengumuman=document.querySelector("#muat-pengumuman");
const statusPengumuman=document.querySelector("#status-pengumuman");
const isiPengumuman=document.querySelector("#isi-pengumuman");
tombolPengumuman.addEventListener("click",()=>{
 const xhr=new XMLHttpRequest();
 tombolPengumuman.disabled=true;statusPengumuman.className="status";statusPengumuman.textContent="Memuat pengumuman...";isiPengumuman.textContent="";
 xhr.open("GET", "pengumuman.txt", true);
 xhr.onreadystatechange=()=>{
  if(xhr.readyState!==XMLHttpRequest.DONE)return;
  if(xhr.status>=200&&xhr.status<300){isiPengumuman.textContent=xhr.responseText;statusPengumuman.textContent="Pengumuman berhasil dimuat.";statusPengumuman.className="status success";}
  else{statusPengumuman.textContent=`Gagal memuat pengumuman (HTTP ${xhr.status}). Periksa file dan coba lagi.`;isiPengumuman.textContent="Pengumuman tidak dapat ditampilkan.";statusPengumuman.className="status error";}
  tombolPengumuman.disabled=false;
 };
 xhr.onerror=()=>{statusPengumuman.textContent="Gangguan jaringan. Pastikan server praktikum berjalan.";statusPengumuman.className="status error";tombolPengumuman.disabled=false;};
 xhr.send();
});

// Fetch untuk API lokal atau eksternal; pilihan sumber tidak berubah otomatis saat gagal.
const sumber=document.querySelector("#sumber"), tombolPeserta=document.querySelector("#ambil-peserta");
const statusPeserta=document.querySelector("#status-peserta"),info=document.querySelector("#info-peserta"),daftar=document.querySelector("#daftar-peserta");
tombolPeserta.addEventListener("click",async()=>{
 const lokal=sumber.value==="mock",namaSumber=lokal?"Mock lokal":"JSONPlaceholder";
 const url=lokal?"/api/users?delay=1500":"https://jsonplaceholder.typicode.com/users";
 tombolPeserta.disabled=true;statusPeserta.className="status";statusPeserta.textContent="Memuat data peserta...";info.textContent=`Sumber: ${namaSumber} · Memuat...`;daftar.replaceChildren();
 try{
  const response=await fetch(url);
  if(!response.ok)throw new Error(`HTTP ${response.status}`);
  const users=await response.json();
  if(!Array.isArray(users))throw new Error("Format response bukan array.");
  const tampil=users.slice(0,3);
  if(!tampil.length){const li=document.createElement("li");li.textContent="Belum ada peserta.";daftar.append(li);}
  tampil.forEach(user=>{const li=document.createElement("li"),nama=document.createElement("strong"),email=document.createElement("div");nama.textContent=user.name??"Nama tidak tersedia";email.className="email";email.textContent=user.email??"Email tidak tersedia";li.append(nama,email);daftar.append(li);});
  statusPeserta.textContent="Data peserta berhasil diterima.";statusPeserta.className="status success";info.textContent=`Sumber: ${namaSumber} · Jumlah data ditampilkan: ${tampil.length}`;
 }catch(error){
  statusPeserta.textContent=lokal?`Gagal mengambil data: ${error.message}`:`Gagal mengambil API eksternal: ${error.message}. Periksa internet atau pilih Mock lokal secara manual.`;
  statusPeserta.className="status error";info.textContent=`Sumber: ${namaSumber} · Jumlah data: 0`;
 }finally{tombolPeserta.disabled=false;}
});