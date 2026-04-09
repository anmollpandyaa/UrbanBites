function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="flex justify-center gap-4 px-8 pt-20 pb-6 flex-wrap mb-20">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-4 py-2 rounded-full border 
            ${
              selectedCategory === category
                ? "bg-orange-500 text-white"
                : "bg-white"
            }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;