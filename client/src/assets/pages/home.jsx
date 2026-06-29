import React, { useState } from 'react';
import { Search, BookOpen, ShoppingBag, Calendar, RefreshCw, Star, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
//import BookCard from '../components/BookCard';
import Categories from '../components/Categories';
import Description from '../components/Description';
import Productgrid from '../components/Productgrid';
// import Banner from '../components/Banner';
import Hero from '../components/Hero';
export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data representing books fetched from the Book Management Module [cite: 10, 12]
  const featuredBooks = [
    { id: 1, title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', price: 450, type: 'Buy', condition: 'Like New', rating: 4.8, image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400' },
    { id: 2, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 80, type: 'Rent', condition: 'Good', rating: 4.5, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { id: 3, title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', price: 600, type: 'Buy', condition: 'Fair', rating: 4.9, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400' },
    { id: 4, title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', price: 120, type: 'Rent', condition: 'Excellent', rating: 4.7, image: 'https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?auto=format&fit=crop&q=80&w=400' },
  ];

  const categories = ['Academic & Textbooks', 'Fiction', 'Non-Fiction', 'Sci-Fi & Fantasy', 'Biography', 'Self-Help'];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      
      {/* 1. HERO SECTION */}
      <Hero />
      {/* 2. QUICK CATEGORIES */}
 

      <Categories categories={categories} />

      {/* 3. HOW IT WORKS */}
      <Description />

      {/* 4. FEATURED PRODUCTS GRID */}

      <Productgrid book={featuredBooks} />

      {/* 5. BENEFITS AND IMPACT BANNER */}
      {/* <Banner /> */}

    </div>
  );
}
