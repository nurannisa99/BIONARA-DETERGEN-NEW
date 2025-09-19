import React from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaTiktok,
  FaFacebook,
  FaShopify,
  FaWhatsapp,
} from "react-icons/fa";
import logoHitam from "../assets/logo-hitam.png";
import tpIcon from "../assets/tp.png"; // ✅ Tokopedia custom icon

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const menuItems = [
    { name: "Beranda", link: "/" },
    { name: "Tentang Kami", link: "/tentang-kami" },
    { name: "Produk", link: "/produk" },
    { name: "Informasi", link: "/informasi" },
    { name: "Pemesanan", link: "/pemesanan" },
  ];

  const socialLinks = [
    {
      icon: <FaInstagram />,
      color: "text-pink-600",
      link: "https://www.instagram.com/bionara.official?igsh=MW5hZTR6Y3htdmQ2dQ==",
    },
    {
      icon: <FaTiktok />,
      color: "text-black",
      link: "https://www.tiktok.com/@bionaradetergenofficial?_t=zs-8zi2huue6oz&_r=11",
    },
    {
      icon: <FaFacebook />,
      color: "text-blue-600",
      link: "https://www.facebook.com/share/16jogmasnW/",
    },
    {
      icon: <FaShopify />,
      color: "text-red-600",
      link: "http://shopee.co.id/bionara.id",
    },
    {
      // ✅ gunakan gambar Tokopedia sendiri
      icon: <img src={tpIcon} alt="Tokopedia" className="w-6 h-6 inline-block" />,
      color: "",
      link: "https://vt.tokopedia.com/t/ZSHGnpobNsAtf-5e5nt/",
    },
    {
      icon: <FaWhatsapp />,
      color: "text-green-700",
      link: "https://wa.me/6282250834318",
    },
  ];

  return (
    <footer className="bg-[#55A61B] text-black w-full">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo & Alamat */}
        <div className="text-center md:text-left">
          <img src={logoHitam} alt="Bionara" className="h-12 mb-4 mx-auto md:mx-0" />
          <p className="text-sm leading-relaxed">
            Panjangsari Baru, RT.04/RW10, Parakan Wetan,<br />
            Kec. Parakan, Kabupaten Temanggung, Jawa Tengah 56254
          </p>
        </div>

        {/* Menu */}
        <div className="text-center">
          <h3 className="font-semibold text-lg mb-4">Menu</h3>
          <ul className="space-y-2 text-sm">
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.link}
                  onClick={scrollToTop}
                  className="hover:text-green-900 transition-colors duration-200"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kontak & Media Sosial */}
        <div className="text-center md:text-right">
          <h3 className="font-semibold text-lg mb-4">Kontak & Media Sosial</h3>
          <div className="flex justify-center md:justify-end space-x-5 mb-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${social.color} text-xl hover:scale-110 transition-transform duration-200`}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <p className="text-sm">
            Email:{" "}
            <a
              href="mailto:p2mwbionara@gmail.com"
              className="underline hover:text-green-900 transition-colors duration-200"
            >
              p2mwbionara@gmail.com
            </a>
          </p>
        </div>
      </div>

      <div className="bg-green-900 text-white text-center py-3 text-xs md:text-sm">
        © {new Date().getFullYear()} Bionara. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
