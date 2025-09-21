import Link from "next/link"
import Image from "next/image"

const recipes = [
  {
    id: 1,
    title: "Chocolate Cake",
    desc: "Rich & moist homemade chocolate cake.",
    img: "mic.jpg",
  },
  {
    id: 2,
    title: "Chicken Biryani",
    desc: "Spicy & flavorful rice with chicken masala.",
    img: "mic.jpg",
  },
  {
    id: 3,
    title: "Caesar Salad",
    desc: "Fresh lettuce, parmesan & creamy dressing.",
    img: "mic.jpg",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-4xl font-bold text-center text-indigo-700">
        🍽️ My Recipe Collection
      </h1>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition"
          >
            <div className="relative h-48 w-full">
              <div               
               src={recipe.img}
                alt={recipe.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-800">{recipe.title}</h2>
              <p className="mt-2 text-gray-600">{recipe.desc}</p>
              <Link
                href={`/recipe/${recipe.id}`}
                className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
              >
                View Recipe
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
