import daun1 from "../assets/daun1.png";
import daun2 from "../assets/daun2.png";
import daun3 from "../assets/daun3.png";
import tp from "../assets/tp.png";
import React, { useState, useEffect } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

const Pemesanan = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      className="relative w-full min-h-screen flex flex-col py-16 px-6 md:px-20 border-b border-green-700"
      style={{
        background:
          "linear-gradient(to bottom, #FFFFFF 10%, #97C179 47%, #55A61B 100%)",
      }}
    >
      {/* === Dekorasi Daun === */}
      <img
        src={daun1}
        alt="daun dekorasi"
        className="absolute top-1 right-0 w-64 md:w-80 opacity-80 animate-float-slow"
        style={{ transform: "translateX(2rem)" }}
      />
      <img
        src={daun2}
        alt="daun dekorasi"
        className="absolute bottom-20 right-0 w-56 md:w-72 opacity-80 animate-float-slow"
        style={{ transform: "translateX(1.5rem)" }}
      />
      <img
        src={daun3}
        alt="daun dekorasi"
        className="absolute top-20 left-0 w-56 md:w-72 opacity-80 animate-float-slow"
        style={{ transform: "translateX(-2rem)" }}
      />

      {/* === Konten Utama === */}
      <main className="flex-grow relative z-10">
        <section className="text-center py-12 px-4">
          {/* <h2 className="text-2xl md:text-3xl font-bold mb-8 decoration-green-600 underline-offset-8">
            DAPATKAN INFO TERBARU <br /> DAN PESAN SEKARANG
          </h2> */}

          {/* WhatsApp */}
<h3 className="text-2xl md:text-3xl font-bold mb-8 decoration-green-600 underline-offset-8">
  Pesan Sekarang Lewat WhatsApp
</h3>
<div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
  {/* WA 1 */}
  <a
    href="https://wa.me/6289672267698"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg shadow hover:bg-green-600 transition"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/124/124034.png"
      alt="WA"
      className="w-6 h-6"
    />
    WhatsApp 1
  </a>

  {/* WA 2 */}
  <a
    href="https://wa.me/6282250834318"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg shadow hover:bg-green-600 transition"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/124/124034.png"
      alt="WA"
      className="w-6 h-6"
    />
    WhatsApp 2
  </a>
</div>


         {/* Media Sosial & Marketplace */}
<h3 className="text-2xl md:text-3xl font-bold mb-8 decoration-green-600 underline-offset-8">
  Ikuti Kami di Media Sosial & Marketplace
</h3>

{/* Baris Media Sosial */}
<div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto mb-6">
  <a
    href="https://www.instagram.com/bionara.official?igsh=MW5hZTR6Y3htdmQ2dQ=="
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg shadow hover:bg-pink-600 transition"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
      alt="IG"
      className="w-6 h-6"
    />
    @bionara.official
  </a>

  <a
    href="https://www.tiktok.com/@bionaradetergenofficial?_t=zs-8zi2huue6oz&_r=11"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 bg-blue-950 text-white px-4 py-2 rounded-lg shadow hover:bg-gray-800 transition"
  >
    <img
      src="https://i.pinimg.com/736x/e4/06/19/e406192290967ba61e8277e7dbfde0a5.jpg"
      alt="TikTok"
      className="w-6 h-6"
    />
    @bionaradetergenofficial
  </a>

  <a
    href="https://www.facebook.com/share/16jogmasnW/"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
      alt="FB"
      className="w-6 h-6"
    />
    bionara deterjen
  </a>
</div>

{/* Baris Marketplace */}
<div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
  <a
    href="http://shopee.co.id/bionara.id"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg shadow hover:bg-orange-600 transition"
  >
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqjlSfp8W7VHtmhJySpK7oodmGP0yV-8NVAQ&s"
      alt="Shopee"
      className="w-6 h-6"
    />
    Shopee
  </a>

  <a
    href="https://vt.tokopedia.com/t/ZSHGnpobNsAtf-5e5nt/"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition"
  >
    <img src={tp} alt="Tokopedia" className="w-6 h-6" />
    Tokopedia
  </a>
</div>

        </section>

        {/* === Lokasi === */}
        <section>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 decoration-green-600 underline-offset-8">
              LOKASI
            </h2>

            <p className="mb-6 text-gray-800 flex justify-center items-center gap-2">
              <FaMapMarkerAlt className="text-green-700 text-xl" />
              Panjangsari Baru, RT.04/RW10, Parakan Wetan,
              Kec. Parakan, Kabupaten Temanggung, Jawa Tengah 56254
            </p>

            <div className="w-full h-72 md:h-96 shadow-lg rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.217735190835!2d110.1033606!3d-7.2781771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7077a1be622633%3A0x133f9642bb049917!2sBIONARA%20Detergen!5e0!3m2!1sid!2sid!4v1690100000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Bionara"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      {/* Tombol Scroll to Top */}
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

export default Pemesanan;
