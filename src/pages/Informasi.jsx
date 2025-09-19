import React, { useState, useEffect } from "react";

// Import aset gambar
import baju10 from "../assets/baju-10.png";
import baju20 from "../assets/baju-20.png";
import tutup10 from "../assets/tutup-10ml.png";
import tutup20 from "../assets/tutup-20ml.png";
import air from "../assets/air.png";
import kemasanDepan from "../assets/kemasan-depan.png";
import kemasanBelakang from "../assets/kemasan-belakang.png";
import cengkeh from "../assets/cengkeh.png";
import daun1 from "../assets/daun1.png";
import daun3 from "../assets/daun3.png";
import bahan from "../assets/bahan.png"; 
import lerak from "../assets/lerak.png"; 

const Informasi = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      className="pt-20 relative min-h-screen"
      style={{
        background:
          "linear-gradient(to bottom, #FFFFFF 10%, #97C179 47%, #55A61B 100%)",
      }}
    >
      {/* Dekorasi Daun */}
      <img src={daun1} alt="" className="absolute top-1 right-0 w-90 opacity-80 animate-float-slow" />
      <img src={daun3} alt="" className="absolute top-20 left-0 w-80 opacity-80 animate-float-slow" />

      <main className="flex-grow">
        {/* === CARA PENGGUNAAN === */}
        <section className="w-full border-b border-green-700 relative">
          <div className="max-w-6xl mx-auto px-6 md:px-12 py-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-center text-green-900 mb-8">
              CARA PENGGUNAAN
            </h2>

            {/* Takaran */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
  {/* 10 Potong */}
  <div className="flex flex-col items-center p-6">
    <img src={baju10} alt="10 Potong" className="w-16 h-16 mb-4" />
    <p className="font-bold text-lg text-green-800">10 Potong</p>

    <div className="flex items-center justify-center gap-3 mt-4">
      <img src={tutup10} alt="10ml" className="w-14 h-14" />
      <span className="text-2xl font-bold">+</span>
      <img src={air} alt="Air 10L" className="w-12 h-12" />
    </div>

    <p className="text-sm mt-2">½ Tutup (10 mL) + 10 Liter Air</p>
  </div>

  {/* 20 Potong */}
  <div className="flex flex-col items-center p-6">
    <img src={baju20} alt="20 Potong" className="w-16 h-16 mb-4" />
    <p className="font-bold text-lg text-green-800">20 Potong</p>

    <div className="flex items-center justify-center gap-3 mt-4">
      <img src={tutup20} alt="20ml" className="w-14 h-14" />
      <span className="text-2xl font-bold">+</span>
      <img src={air} alt="Air 10L" className="w-12 h-12" />
    </div>

    <p className="text-sm mt-2">1 Tutup (20 mL) + 10 Liter Air</p>
  </div>
</div>

            {/* === Petunjuk Pemakaian dengan Card === */}
            <div className="mt-10 max-w-3xl mx-auto bg-green-100  bg-opacity-80 rounded-2xl shadow-lg p-6 md:p-8">
              <h3 className="text-lg md:text-xl font-bold text-green-900 mb-4 text-center">
                Petunjuk Pemakaian
              </h3>
              <ol className="list-decimal list-inside text-gray-800 space-y-2 text-sm md:text-base">
                <li>
                  <strong>Campurkan detergen</strong> BIONARA ke dalam air sesuai takaran yang dianjurkan.
                </li>
                <li>
                  <strong>Masukkan pakaian</strong> dan aduk pelan agar busa merata di setiap serat.
                </li>
                <li>
                  <strong>Rendam ±15 menit</strong> supaya kotoran membandel bisa terlepas sempurna.
                </li>
                <li>
                  <strong>Cuci & bilas</strong> hingga bersih—aroma segar alami akan tetap menempel.
                </li>
              </ol>
              <p className="mt-4 text-center text-green-700 text-sm">
                ✨ Aman untuk cuci tangan maupun mesin, jadi bebas khawatir!
              </p>
            </div>
          </div>
        </section>

        {/* === FORMULA === */}
        <section className="w-full border-b border-green-700 relative">
          {/* Dekorasi di sekitar formula */}
  <img
    src={cengkeh}
    alt=""
    className="absolute top-0 -right-12 w-40 md:w-45 opacity-80 pointer-events-none"
  />
  <img
    src={bahan}
    alt="Dekorasi Bahan"
    className="absolute bottom-0 -left-12 w-40 md:w-48 opacity-70 pointer-events-none"
  />
          <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 relative z-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-center text-green-900 mb-8">
              FORMULA DETERGEN
            </h2>
            <div className="overflow-x-auto">
              <table className="table-auto w-full rounded-lg shadow-md text-left bg-white bg-opacity-70">
                <thead className="bg-green-700 text-white">
                  <tr>
  <th className="px-4 py-2 text-center">Bahan</th>
  <th className="px-4 py-2 text-center">Fungsi</th>
</tr>

                </thead>
                <tbody className="text-gray-800">
  <tr className="border-b">
    <td className="px-4 py-2 text-center">Ekstrak Buah Lerak</td>
    <td className="px-4 py-2 text-center">Zat Aktif & Surfaktan</td>
  </tr>
  <tr className="border-b">
    <td className="px-4 py-2 text-center">Minyak Cengkeh</td>
    <td className="px-4 py-2 text-center">Antibakteri</td>
  </tr>
  <tr className="border-b">
    <td className="px-4 py-2 italic text-center">Decylglucoside</td>
    <td className="px-4 py-2 text-center">Surfaktan</td>
  </tr>
  <tr className="border-b">
    <td className="px-4 py-2 text-center">PEG 400</td>
    <td className="px-4 py-2 text-center">Kosurfaktan</td>
  </tr>
  <tr className="border-b">
    <td className="px-4 py-2 italic text-center">Aquadest</td>
    <td className="px-4 py-2 text-center">Pelarut</td>
  </tr>
  {/* ✅ Tambahan */}
  <tr className="border-b">
    <td className="px-4 py-2 text-center">NaCl</td>
    <td className="px-4 py-2 text-center">Pengawet Alami</td>
  </tr>
  <tr>
    <td className="px-4 py-2 text-center">Eco Enzyme</td>
    <td className="px-4 py-2 text-center">Surfaktan</td>
  </tr>
</tbody>

              </table>
            </div>
          </div>
        </section>

        {/* === DESAIN KEMASAN === */}
<section className="w-full border-b border-green-700 relative">
  {/* Dekorasi Lerak */}
  <img
    src={lerak}
    alt="Dekorasi Lerak"
    className="absolute bottom-0 right-0 w-28 md:w-36 opacity-70 rotate-12 animate-float-slow pointer-events-none"
  />

  <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 relative z-10">
    <h2 className="text-2xl md:text-3xl font-extrabold text-center text-green-900 mb-8">
      DESAIN KEMASAN
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
      {/* Card Kemasan Depan */}
      <div className="bg-green-100 shadow-md rounded-xl p-4 hover:shadow-lg transition-shadow duration-300">
        <img
          src={kemasanDepan}
          alt="Kemasan Depan"
          className="mx-auto h-72 object-contain"
        />
        <p className="mt-4 font-semibold text-green-900">
          Desain Kemasan Depan
        </p>
      </div>

      {/* Card Kemasan Belakang */}
      <div className="bg-green-100 shadow-md rounded-xl p-4 hover:shadow-lg transition-shadow duration-300">
        <img
          src={kemasanBelakang}
          alt="Kemasan Belakang"
          className="mx-auto h-72 object-contain"
        />
        <p className="mt-4 font-semibold text-green-900">
          Desain Kemasan Belakang
        </p>
      </div>
    </div>
  </div>
</section>


      </main>

      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-green-900 text-white p-3 rounded-full shadow-lg hover:bg-green-800 transition"
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </div>
  );
};

export default Informasi;
