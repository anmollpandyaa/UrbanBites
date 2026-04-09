import { Heart } from "lucide-react";
import { useState } from "react";

function FoodCard({ food, addToCart }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition relative">
      <button
        onClick={() => setLiked(!liked)}
        className="absolute top-3 right-3"
      >
        <Heart
          size={20}
          className={liked ? "text-red-500 fill-red-500" : "text-gray-400"}
        />
      </button>

      <img
        src={food.image}
        alt={food.name}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-bold mb-1">
          {food.name}
        </h3>

        <p className="text-gray-500 text-sm mb-2">
          {food.description}
        </p>

        <p className="font-semibold mb-3">
          ₹{food.price}
        </p>

        <button
          onClick={() => addToCart(food)}
          className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;