import { useState } from "react";

export default function AddBook() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Book listing submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-orange-600">
            PaperTrail
          </h1>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto py-10 px-6">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-3xl font-bold text-slate-800 mb-6">
            Sell Your Book
          </h2>

          {message && (
            <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-6">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block mb-2 font-medium">
                Book Title
              </label>
              <input
                type="text"
                placeholder="Enter book title"
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Author
              </label>
              <input
                type="text"
                placeholder="Author name"
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Category
              </label>
              <select className="w-full border rounded-lg px-4 py-3">
                <option>Computer Science</option>
                <option>Engineering</option>
                <option>Mathematics</option>
                <option>Novels</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Price (₹)
              </label>
              <input
                type="number"
                placeholder="250"
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Condition
              </label>
              <select className="w-full border rounded-lg px-4 py-3">
                <option>New</option>
                <option>Good</option>
                <option>Fair</option>
                <option>Poor</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Description
              </label>
              <textarea
                rows="4"
                placeholder="Describe your book..."
                className="w-full border rounded-lg px-4 py-3"
              ></textarea>
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Image URL
              </label>
              <input
                type="text"
                placeholder="Paste image link"
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold"
            >
              Publish Listing
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}