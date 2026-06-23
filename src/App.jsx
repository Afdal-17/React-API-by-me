import React, { useState, useEffect } from 'react';

function App() {
  // state untuk nampung data
  const [dataBarang, set_dataBarang] = useState([]);
  const [sudahDiKlik, set_sudahDiKlik] = useState(false); // cek tombol udah diklik apa belom

  // ini fungsi buat narik data dari internet pake API gratisan
  const ambil_Data_Dari_Internet = () => {
    console.log("sedang mengambil data bro...");
    
    fetch('https://dummyjson.com/products')
      .then(function(respon) {
        return respon.json();
      })
      .then(function(hasil_json) {
        // masukin ke state
        set_dataBarang(hasil_json.products);
        set_sudahDiKlik(true); // ubah jadi true biar datanya muncul
      })
      .catch(function(error) {
        alert("Yah error ngambil data: " + error);
      });
  }

  return (
    <div>
      <div id="kepala-web">
        <h1><marquee width="60%">Selamat Datang di Warung API Pak Budi - Belajar React JS</marquee></h1>
      </div>
      
      <div className="konten-tengah">
        <h2>Katalog Barang:</h2>
        
        {/* kalau belom diklik, tampilin tombol ini aja */}
        {sudahDiKlik == false ? (
          <div>
            <p>Silahkan klik tombol di bawah untuk melihat stok barang kita hari ini.</p>
            <button className="tombol-sakti" onClick={ambil_Data_Dari_Internet}>
              Tarik Data Barang Sekarang!
            </button>
          </div>
        ) : (
          <div>
            <p style={{color: 'green', fontWeight: 'bold'}}>Berhasil ngambil data!! Ini dia listnya:</p>
            <hr />
            
            {/* ini buat ngeloop data array jadi html */}
            {dataBarang.map((barang_satuan) => {
              return (
                <div className="kotak-barang" key={barang_satuan.id}>
                  <img className="gambar-produk" src={barang_satuan.thumbnail} />
                  <br/>
                  <b>{barang_satuan.title}</b>
                  <p>Kategori: {barang_satuan.category}</p>
                  <p className="harga-tag">${barang_satuan.price}</p>
                </div>
              );
            })}
            
            {/* div untuk ngakalin float wkwk */}
            <div className="clear"></div>
          </div>
        )}
      </div>

      <div className="tulisan-footer">
        <p>Copyright 2024 - Dibuat dengan keringat dan kopi oleh programmer pemula</p>
      </div>
    </div>
  );
}

export default App;
