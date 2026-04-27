function CategoryFilters({ activeCategory, setActiveCategory }) {
  const categories = [
    "All Events",
    "Hackathon",
    "Conference",
    "Workshop",
    "Competition",
    "Career Fair",
    "Webinar",
  ]

  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-10 py-4 flex gap-4 overflow-x-auto">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2 rounded-full whitespace-nowrap transition-all duration-200
              ${
                activeCategory === category
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CategoryFilters