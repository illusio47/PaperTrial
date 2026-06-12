import { ArrowRight } from 'lucide-react';
import BookCard from '../components/BookCard';
//import { featuredBooks } from '../pages/home'; // Importing mock data from home page for demonstration
function Productgrid() {

    const featuredBooks = [
    { id: 1, title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', price: 450, type: 'Buy', condition: 'Like New', rating: 4.8, image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400' },
    { id: 2, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 80, type: 'Rent', condition: 'Good', rating: 4.5, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { id: 3, title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', price: 600, type: 'Buy', condition: 'Fair', rating: 4.9, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400' },
    { id: 4, title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', price: 120, type: 'Rent', condition: 'Excellent', rating: 4.7, image: 'https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?auto=format&fit=crop&q=80&w=400' },
  ];
  return (
     <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Trending Handpicked Listings</h2>
            <p className="text-slate-500 mt-1">Verified book quality from local sellers near you.</p>
          </div>
          <button className="hidden sm:flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-semibold transition group">
            Explore All Listings <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
          </button>
        </div>

        {/* Book Card Component Layout Loop [cite: 6] */}

        <BookCard book={featuredBooks}  />
        
       

        {/* Mobile Call-To-Action Element */}
        <div className="mt-8 text-center sm:hidden">
          <button className="w-full bg-slate-100 text-slate-700 font-medium py-3 rounded-xl hover:bg-slate-200 transition text-sm">
            Explore All Listings
          </button>
        </div>
      </section>

  );
}

export default Productgrid;