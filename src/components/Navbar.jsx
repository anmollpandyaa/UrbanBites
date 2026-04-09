import { ShoppingCart } from "lucide-react";

function Navbar({ cartCount, setShowCart }) {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md sticky top-0 z-40">
      <h1 className="text-2xl font-bold text-orange-600">
        UrbanBites
      </h1>

      <button
        onClick={() => setShowCart(true)}
        className="relative flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
      >
        <ShoppingCart size={18} />
        Cart
        <span className="absolute -top-2 -right-2 bg-yellow-400 text-xs font-bold px-2 py-0.5 rounded-full">
          {cartCount}
        </span>
      </button>
    </nav>
  );
}

export default Navbar;