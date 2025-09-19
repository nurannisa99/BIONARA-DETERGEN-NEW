import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa"; 
import produk1 from "../assets/produk1.png";
import produk2 from "../assets/produk2.png";
import produk3 from "../assets/produk3.png";
import produk4 from "../assets/produk4.png";
import daun1 from "../assets/daun1.png"; // tambahkan gambar daun PNG transparan
import daun2 from "../assets/daun2.png";
import daun3 from "../assets/daun3.png";

const Beranda = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="pt-20 relative overflow-hidden"
      style={{
        background: "linear-gradient(to bottom, #FFFFFF 10%, #97C179 47%, #55A61B 100%)",
      }}
    >
      {/* Dekorasi Daun – posisi di belakang dan ukuran sedang */}
<img
  src={daun1}
  alt="daun dekorasi"
  className="absolute top-2 right-0 w-56 sm:w-64 md:w-72 opacity-80 animate-float-slow z-0"
/>
<img
  src={daun2}
  alt="daun dekorasi"
  className="absolute bottom-20 right-0 w-52 sm:w-60 md:w-68 opacity-80 animate-float-slow z-0"
/>
<img
  src={daun3}
  alt="daun dekorasi"
  className="absolute top-20 left-0 w-52 sm:w-60 md:w-68 opacity-80 animate-float-slow z-0"
/>


      {/* Hero Section */}
      <section className="py-8 md:py-12 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between -mt-6">
        {/* Left Text */}
        <div className="md:w-1/2 mb-8 md:mb-0 ml-10 md:ml-40 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            BIONARA
          </h1>
          <p className="text-lg md:text-xl text-gray-800 mb-6">
            Biodetergen Nanopartikel <br /> Ekstrak Buah Lerak dan Minyak Cengkeh
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/pemesanan"
              className="bg-green-900 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-green-800 transition transform hover:scale-105"
            >
              PESAN SEKARANG
            </Link>
            <Link
              to="/produk"
              className="bg-green-900 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-green-800 transition transform hover:scale-105"
            >
              LIHAT PRODUK
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-start mr-6 md:mr-12 animate-float">
          <img
            src={produk1}
            alt="Produk Bionara"
            className="w-full h-auto object-contain max-w-sm transform transition-transform duration-700 hover:scale-105 hover:rotate-2"
          />
        </div>
      </section>

      {/* Gallery Section */}
      <section id="produk" className="py-12 px-6 md:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[produk2, produk3, produk4].map((produk, index) => (
            <div
              key={index}
              className="flex justify-center items-center group animate-fadeInUp"
            >
              <img
                src={produk}
                alt={`Produk ${index + 1}`}
                className="max-w-xs h-auto object-contain transform transition-transform duration-500 ease-in-out group-hover:scale-110 group-hover:-translate-y-2"
              />
            </div>
          ))}
        </div>
      </section>
      <div className="border-t border-green-700 w-full"></div>

      {/* Scroll to Top Button */}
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

export default Beranda;
