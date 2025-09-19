import React, { useEffect, useState } from "react";
import produk5 from "../assets/produk5.png";
import produkKiri from "../assets/produk1.png";
import produkKanan from "../assets/produk5.png";
import { FaLeaf, FaShieldAlt } from "react-icons/fa";
import { GiChemicalDrop } from "react-icons/gi";
import { CheckCircle } from "lucide-react";
import daun1 from "../assets/daun1.png";
import daun3 from "../assets/daun3.png";
import cengkeh from "../assets/cengkeh.png";   // gambar cengkeh
import lerak from "../assets/lerak.png";       // gambar lerak

const TentangKami = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      className="pt-20 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #FFFFFF 10%, #97C179 47%, #55A61B 100%)",
      }}
    >
      {/* Dekorasi Daun – posisi di belakang dan ukuran sedang */}
<img
  src={daun1}
  alt="daun dekorasi"
  className="absolute top-2 right-0 w-56 sm:w-64 md:w-72 opacity-80 animate-float-slow z-0"
/>
{/* <img
  src={daun2}
  alt="daun dekorasi"
  className="absolute bottom-20 right-0 w-52 sm:w-60 md:w-68 opacity-80 animate-float-slow z-0"
/> */}
<img
  src={daun3}
  alt="daun dekorasi"
  className="absolute top-20 left-0 w-52 sm:w-60 md:w-68 opacity-80 animate-float-slow z-0"
/>


      {/* Section Tentang Kami */}
      <section className="py-16 px-6 md:px-20 border-b border-green-700">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center">
            <img src={produk5} alt="Produk Bionara" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-700 mb-6">
              Tentang Kami
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify md:text-lg">
              Bionara merupakan inovasi detergen berbahan alami yang ramah
              lingkungan dengan teknologi nanopartikel untuk memaksimalkan
              proses pembersihan. Partikel berukuran nano memiliki luas
              permukaan lebih besar pada setiap unit massanya, sehingga mampu
              berinteraksi dengan lebih banyak molekul kotoran yang menempel
              pada pakaian. Hasilnya, proses pembersihan menjadi lebih optimal
              tanpa mengurangi sifat ramah lingkungan produk ini.
            </p>
          </div>
        </div>
      </section>

      {/* Section Keunggulan Produk */}
      <section className="relative py-16 px-6 md:px-20 border-b border-green-700">
        {/* Gambar cengkeh di pojok kanan */}
        <img
  src={cengkeh}
  alt="cengkeh dekorasi"
  className="absolute top-0 -right-12 w-40 md:w-45 opacity-80 pointer-events-none"
/>

        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-green-700 mb-8 text-center">
            Keunggulan Produk
          </h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex justify-center mb-4">
                <FaLeaf className="text-green-600 text-5xl" />
              </div>
              <h4 className="font-semibold text-lg mb-2 text-green-700">
                Detergen Berbahan Aktif Tumbuhan
              </h4>
              <p className="text-gray-600">
                Lembut di tangan dan menjaga serat pakaian.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex justify-center mb-4">
                <GiChemicalDrop className="text-green-600 text-5xl" />
              </div>
              <h4 className="font-semibold text-lg mb-2 text-green-700">
                Mengandung pH Lembut di Kulit
              </h4>
              <p className="text-gray-600">
                Aman untuk kulit tangan dan tidak menyebabkan iritasi.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex justify-center mb-4">
                <FaShieldAlt className="text-green-600 text-5xl" />
              </div>
              <h4 className="font-semibold text-lg mb-2 text-green-700">
                Perlindungan Antibakteri
              </h4>
              <p className="text-gray-600"> 
  Melindungi dari bakteri seperti <em>Staphylococcus aureus</em>.
</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Manfaat Produk */}
      <section className="relative py-16 px-6 md:px-20 border-b border-green-700">
        {/* Gambar lerak di pojok kiri */}
        <img
  src={lerak}
  alt="lerak dekorasi"
  className="absolute bottom-0 -left-2 w-40 md:w-45 opacity-80 pointer-events-none m-0 p-0"
  style={{ transform: 'translateX(-3rem)' }} // opsional: geser setengah rem keluar
/>


        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-12 text-center">
            Manfaat Produk
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">
            <div className="flex justify-center">
              <img src={produkKiri} alt="Produk Bionara Kiri" />
            </div>

            <div>
              <ul className="space-y-5 text-white md:text-lg">
                {[
                  "Membersihkan noda membandel secara alami",
                  "Melindungi kulit sensitif & aman untuk pakaian bayi",
                  "Membunuh bakteri & menghilangkan bau tak sedap",
                  "Merawat serat kain tetap halus & warna lebih awet",
                  "Ramah lingkungan, tanpa bahan kimia berbahaya",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-start space-x-3"
                  >
                    <CheckCircle className="text-white w-6 h-6 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-center">
              <img src={produkKanan} alt="Produk Bionara Kanan" />
            </div>
          </div>
        </div>
      </section>

      {/* Tombol Scroll ke Atas */}
      {showButton && (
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

export default TentangKami;
