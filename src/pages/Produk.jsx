import React, { useState, useEffect } from "react";
import produk250 from "../assets/produk-250ml.png";
import produk500 from "../assets/produk-500ml.png";
import produk1L from "../assets/produk-1L.png";
import daun1 from "../assets/daun1.png";
import daun2 from "../assets/daun2.png";
import daun3 from "../assets/daun3.png";
import { FaLeaf, FaHandsWash, FaShieldAlt } from "react-icons/fa";
import { GiClothes, GiWaterDrop, GiWashingMachine } from "react-icons/gi";
import { CheckCircle, Droplet, Sparkles, Shirt } from "lucide-react";

const Produk = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowButton(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      className="pt-20 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #FFFFFF 10%, #97C179 47%, #55A61B 100%)",
      }}
    >
      {/* === Dekorasi Daun dengan rem agar overlap produk === */}
      <img
        src={daun1}
        alt="daun dekorasi 1"
        className="absolute top-0 right-0 w-[28rem] md:w-[32rem] opacity-80 animate-float-slow
                   translate-x-[2rem] -translate-y-[1rem]"
      />
      <img
        src={daun2}
        alt="daun dekorasi 2"
        className="absolute bottom-10 right-0 w-[24rem] md:w-[28rem] opacity-80 animate-float-slow
                   translate-x-[1.5rem] translate-y-[1rem]"
      />
      <img
        src={daun3}
        alt="daun dekorasi 3"
        className="absolute top-10 left-0 w-[26rem] md:w-[30rem] opacity-80 animate-float-slow
                   -translate-x-[2rem] translate-y-[2rem]"
      />

      {/* ===== Judul Produk ===== */}
      <section className="py-16 px-6 md:px-20 border-b border-green-700 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-green-900 mb-10">
            PRODUK BIONARA
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[{src: produk250, title:"250 mL"},
              {src: produk500, title:"500 mL"},
              {src: produk1L, title:"1 Liter"}].map((p,i)=>(
              <div key={i}
                className="bg-white rounded-xl shadow-lg overflow-hidden text-center
                           hover:shadow-xl transition">
                <img src={p.src} alt={`Bionara Detergen ${p.title}`}
                     className="w-full h-60 object-cover"/>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800">
                    Bionara Detergen {p.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Deskripsi Produk ===== */}
<section className="py-16 px-6 md:px-20 border-b border-green-700 relative z-10">
  <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-8">
    <h2 className="text-xl font-bold text-center text-green-900 mb-8">
      &lt; Deskripsi Produk &gt;
    </h2>
    <ul className="space-y-4 text-gray-700 md:text-lg">
      {[
        { text: "Berbahan alami ekstrak buah lerak dan minyak cengkeh berkualitas", icon: <FaLeaf className="text-green-600 w-6 h-6" /> },
        { text: "Tidak merusak lingkungan (Eco-friendly)", icon: <Droplet className="text-green-600 w-6 h-6" /> },
        { text: "Menjaga serat dan warna pakaian", icon: <GiClothes className="text-green-600 w-6 h-6" /> },
        { text: "Lembut di tangan, tidak menyebabkan iritasi (merah, gatal, terasa panas, ruam)", icon: <FaHandsWash className="text-green-600 w-6 h-6" /> },
        { text: "Mampu membunuh dan menghambat pertumbuhan bakteri", icon: <FaShieldAlt className="text-green-600 w-6 h-6" /> },
        { text: "Non SLS (Sodium Lauryl Sulfate) dan SLES (Sodium Laureth Sulfate)", icon: <GiWaterDrop className="text-green-600 w-6 h-6" /> },
        { text: "Efektif membersihkan noda", icon: <Sparkles className="text-green-600 w-6 h-6" /> },
        { text: "Aroma khas cengkeh yang menyegarkan dan mampu menghilangkan bau tak sedap", icon: <CheckCircle className="text-green-600 w-6 h-6" /> },
        { text: "Cocok digunakan untuk pakaian berwarna maupun putih", icon: <Shirt className="text-green-600 w-6 h-6" /> },
        { text: "Cocok digunakan untuk mencuci mengunakan tangan maupun mesin cuci", icon: <GiWashingMachine className="text-green-600 w-6 h-6" /> },
      ].map((item, i) => (
        <li key={i} className="flex items-center space-x-3">
          {item.icon}
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  </div>
</section>


      {/* Tombol Scroll to Top */}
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

export default Produk;
