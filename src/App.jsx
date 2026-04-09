import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import FoodCard from "./components/FoodCard";
import Footer from "./components/Footer";
import { useState, useRef } from "react";

const foods = [
  {
    id: 1,
    name: "Bombay Vada Pav",
    category: "Fast",
    price: 40,
    description: "Spicy potato patty in soft pav",
    image: "https://tse2.mm.bing.net/th/id/OIP._r44eoHHrePeVY22fy9fiAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 2,
    name: "Delhi Chole Bhature",
    category: "North Indian",
    price: 120,
    description: "Fluffy bhature with spicy chole",
    image: "https://static.vecteezy.com/system/resources/previews/015/933/726/large_2x/chole-bhature-is-a-north-indian-food-dish-a-combination-of-chana-masala-and-bhatura-or-puri-free-photo.jpg"
  },
  {
    id: 3,
    name: "Kolkata Puchka",
    category: "Spicy",
    price: 30,
    description: "Tangy and spicy street golgappa",
    image: "https://tse2.mm.bing.net/th/id/OIP.uV66NS1q91Cm7Aw6Pk6auQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 4,
    name: "Amritsari Kulcha",
    category: "North Indian",
    price: 90,
    description: "Stuffed kulcha with butter topping",
    image: "https://b.zmtcdn.com/data/dish_photos/dbc/bb2bdc8cd57392829ab2b7e4620eadbc.jpg"
  },
  {
    id: 5,
    name: "Dosa",
    category: "South Indian",
    price: 80,
    description: "Crispy dosa with coconut chutney",
    image: "https://www.awesomecuisine.com/wp-content/uploads/2009/06/Plain-Dosa.jpg"
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const menuRef = useRef(null);

  const categories = ["All", ...new Set(foods.map(food => food.category))];


  const addToCart = (food) => {
    const existing = cart.find(item => item.id === food.id);

    if (existing) {
      setCart(cart.map(item =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...food, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  const decreaseQuantity = (id) => {
    setCart(cart
      .map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);


  let filteredFoods = foods
    .filter(food =>
      selectedCategory === "All" || food.category === selectedCategory
    )
    .filter(food =>
      food.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  if (sortOrder === "low") {
    filteredFoods.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high") {
    filteredFoods.sort((a, b) => b.price - a.price);
  }

  const scrollToMenu = () => {
    menuRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800">

      <Navbar cartCount={totalItems} setShowCart={setShowCart} />

      <Hero
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        scrollToMenu={scrollToMenu}
      />

      <div className="flex justify-center mb-6">
        <button
          onClick={scrollToMenu}
          className="bg-orange-500 text-white px-6 mt-20 py-3 rounded-lg hover:bg-orange-600 transition"
        >
          Explore Menu
        </button>
      </div>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <div className="flex justify-start px-8 mb-6">
        <select
          onChange={(e) => setSortOrder(e.target.value)}
          className="border p-2 rounded-lg"
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <section
        ref={menuRef}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-8 pb-20"
      >
        {filteredFoods.map((food) => (
          <FoodCard key={food.id} food={food} addToCart={addToCart} />
        ))}
      </section>

      {showCart && (
        <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-6 z-50">
          <h2 className="text-xl font-bold mb-4">Your Cart</h2>

          {cart.length === 0 ? (
            <p>No items added.</p>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="mb-3 border-b pb-3">
                  <p className="font-semibold">{item.name}</p>

                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="px-2 bg-gray-200 rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="px-2 bg-gray-200 rounded"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto text-red-500 text-sm"
                    >
                      Remove
                    </button>
                  </div>

                  <p className="mt-1">₹{item.price * item.quantity}</p>
                </div>
              ))}

              <div className="mt-4 font-bold">
                Total: ₹{totalPrice}
              </div>

              <button className="w-full mt-4 bg-orange-500 text-white py-2 rounded-lg">
                Checkout
              </button>
            </>
          )}

          <button
            onClick={() => setShowCart(false)}
            className="absolute top-4 right-4 text-gray-500"
          >
            ✕
          </button>
        </div>
      )}
      <Footer />
    </div>
  );
}

export default App;