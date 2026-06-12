import { useParams } from "react-router-dom";

export default function BookDetail() {
  const { id } = useParams();

  // Temporary dummy data
  const book = {
    id,
    title: "Data Structures and Algorithms",
    author: "Mark Allen Weiss",
    price: 250,
    rentalPrice: 40,
    condition: "Good",
    category: "Computer Science",
    seller: "seller name",
    rating: 4.5,
    description:
      "A well-maintained textbook covering data structures, algorithms, trees, graphs, and sorting techniques.",
    image: "https://picsum.photos/500/700",
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="bg-white rounded-2xl shadow-lg p-8 grid md:grid-cols-2 gap-10">

          {/* Book Image */}
          <div>
            <img
              src={book.image}
              alt={book.title}
              className="w-full rounded-xl shadow"
            />
          </div>

          {/* Book Info */}
          <div>

            <h1 className="text-4xl font-bold text-slate-800">
              {book.title}
            </h1>

            <p className="text-lg text-gray-500 mt-2">
              by {book.author}
            </p>

            <div className="mt-4">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                {book.condition}
              </span>
            </div>

            <div className="mt-6">
              <h2 className="text-3xl font-bold text-orange-500">
                ₹{book.price}
              </h2>

              <p className="text-gray-600">
                Rent from ₹{book.rentalPrice}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-lg">
                ⭐ {book.rating} / 5
              </p>
            </div>

            <div className="mt-8 flex gap-4">

              <button
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold"
              >
                Buy Now
              </button>

              <button
                className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold"
              >
                Rent Book
              </button>

            </div>

            {/* Seller */}
            <div className="mt-10 border-t pt-6">

              <h3 className="text-xl font-semibold mb-2">
                Seller Information
              </h3>

              <p className="text-gray-700">
                {book.seller}
              </p>

            </div>

          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Description
          </h2>

          <p className="text-gray-700 leading-7">
            {book.description}
          </p>

        </div>

        {/* Reviews */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Reviews
          </h2>

          <div className="space-y-4">

            <div className="border-b pb-4">
              <p className="font-semibold">
                Anjali Nair
              </p>
              <p className="text-yellow-500">
                ★★★★★
              </p>
              <p className="text-gray-600">
                Book was exactly as described.
              </p>
            </div>

            <div className="border-b pb-4">
              <p className="font-semibold">
                Arjun Menon
              </p>
              <p className="text-yellow-500">
                ★★★★☆
              </p>
              <p className="text-gray-600">
                Good condition and fast delivery.
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}