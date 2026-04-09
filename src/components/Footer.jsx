function Footer() {
  return (
    <footer className="bg-[#E8DFC8] text-[#1F2A44] mt-20">
      
      <div className="max-w-6xl mx-auto px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand Section */}
        <div>
          <h3 className="text-2xl font-bold mb-4 tracking-wide">
            UrbanBites
          </h3>
          <p className="text-sm text-[#2E3A59] leading-relaxed">
            India’s favourite street flavours curated with
            authenticity and delivered fresh to your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">
            Explore
          </h4>
          <ul className="space-y-2 text-sm text-[#2E3A59]">
            <li className="hover:text-black cursor-pointer transition">Home</li>
            <li className="hover:text-black cursor-pointer transition">Menu</li>
            <li className="hover:text-black cursor-pointer transition">Cart</li>
            <li className="hover:text-black cursor-pointer transition">Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold mb-4">
            Contact
          </h4>
          <p className="text-sm text-[#2E3A59]">Mumbai, India</p>
          <p className="text-sm text-[#2E3A59]">+91 98765 43210</p>
          <p className="text-sm text-[#2E3A59]">support@urbanbites.in</p>
        </div>

      </div>

      {/* Bottom Strip */}
      <div className="border-t border-[#D4C8A8] text-center py-5 text-sm text-[#2E3A59]">
        © {new Date().getFullYear()} UrbanBites. Crafted with flavour.
      </div>

    </footer>
  );
}

export default Footer;