function Hero({ searchTerm, setSearchTerm, scrollToMenu }) {
    return (
        <section className="text-center py-16 px-6 bg-gradient-to-r from-orange-100 to-yellow-50">
            <h2 className="text-4xl font-bold mb-4">
                India’s Favourite Street Flavours
            </h2>
            <p className="text-gray-600 mb-6">
                Fresh. Spicy. Delivered Fast.
            </p>

            <input
                type="text"
                placeholder="Search food..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        scrollToMenu();
                    }
                }}
                className="w-full max-w-md p-3 rounded-lg border shadow-sm"
            />
        </section>
    );
}

export default Hero;