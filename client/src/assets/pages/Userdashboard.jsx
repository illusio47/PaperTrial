import Dashboardnavbar from '../components/Dashboard/Dashboardnavbar';
import DashboardHero from '../components/Dashboard/DashboardHero';
import Quickactions from '../components/Dashboard/Quickactions';
import Categoriessection from '../components/Dashboard/Categoriessection';
import Filtersidebar from '../components/Dashboard/filtersidebar';
import Marketplacegrid from '../components/Dashboard/Marketplacegrid';
import Recommendebook from '../components/Dashboard/Recommendebook';
import Activitysection from '../components/Dashboard/Activitysection';
import Footer from '../components/Footer';



import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Search, User, ShoppingBag, Calendar, Heart,   
  Filter, Star, Grid, ListFilter, Sliders, PlusCircle, 
  Compass, Bell, Clock, ArrowRight, ShieldCheck, HelpCircle,
  Sparkles, CheckCircle, ArrowUpRight
} from 'lucide-react';


export default function UserDashboard() {
  // Filter States
  const [searchTitle, setSearchTitle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState(1000);
  const [listingType, setListingType] = useState('Both');

  // Dummy Book Data Arrays
  const bookListings = [
    { id: 1, title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', category: 'Computer Science', condition: 'Like New', price: 550, rentPrice: 15, seller: 'Rahul Sharma', rating: 5, image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400' },
    { id: 2, title: 'Standard Engineering Mathematics', author: 'H.K. Dass', category: 'Engineering', condition: 'Good', price: 420, rentPrice: 12, seller: 'Priya Patel', rating: 4, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400' },
    { id: 3, title: 'Robbins Basic Pathology', author: 'Vinay Kumar', category: 'Medical', condition: 'Excellent', price: 1200, rentPrice: 35, seller: 'Dr. Aman Verma', rating: 5, image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=400' },
    { id: 4, title: 'Principles of Corporate Finance', author: 'Richard Brealey', category: 'Business', condition: 'Fair', price: 310, rentPrice: 10, seller: 'Sneha Mehta', rating: 3, image: 'https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?auto=format&fit=crop&q=80&w=400' },
    { id: 5, title: 'The Silent Patient', author: 'Alex Michaelides', category: 'Novels', condition: 'Like New', price: 180, rentPrice: 8, seller: 'Kabir Das', rating: 4, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { id: 6, title: 'Quantitative Aptitude for Competitive Exams', author: 'R.S. Aggarwal', category: 'Competitive Exams', condition: 'Good', price: 290, rentPrice: 9, seller: 'Ananya Nair', rating: 4, image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400' },
  ];

  const recommendedBooks = [
    { id: 101, title: 'Clean Code', author: 'Robert C. Martin', price: 400, rentPrice: 14, rating: 5, image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400' },
    { id: 102, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 150, rentPrice: 5, rating: 5, image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400' },
    { id: 103, title: 'Zero to One', author: 'Peter Thiel', price: 220, rentPrice: 7, rating: 4, image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=400' },
  ];

  const categories = [
    { name: 'Computer Science', count: '142 Books' },
    { name: 'Engineering', count: '98 Books' },
    { name: 'Medical', count: '64 Books' },
    { name: 'Business', count: '112 Books' },
    { name: 'Novels', count: '250 Books' },
    { name: 'Competitive Exams', count: '185 Books' }
  ];

  const activities = [
    { id: 1, text: "Purchased 'Fundamentals of Physics' from Amit R.", status: "Order Complete", time: "Today, 02:40 PM" },
    { id: 2, text: "Added 'Atomic Habits' to your wishlist", status: "Saved Item", time: "Yesterday" },
    { id: 3, text: "Listed 'Data Structures & Algorithms' for rent", status: "Listing Active", time: "3 days ago" },
    { id: 4, text: "Returned rented textbook 'Macroeconomics' to campus hub", status: "Return Confirmed", time: "1 week ago" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col" >
      
      {/* ==================== 1. NAVBAR ==================== */}
     <Dashboardnavbar searchTitle={searchTitle} setSearchTitle={setSearchTitle} />

      {/* ==================== 2. HERO SECTION ==================== */}
      <DashboardHero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full">

        {/* ==================== 3. QUICK ACTIONS CARD GRID ==================== */}
        <Quickactions />

        {/* ==================== 4. CATEGORIES SECTION ==================== */}
        <Categoriessection
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* ==================== 5. CORE DUAL COLUMN: FILTERS + BOOK GRID ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start" id="listings"  >
          
          {/* A. FILTERS SIDEBAR */}
          <Filtersidebar 
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchTitle={searchTitle}
            setSearchTitle={setSearchTitle}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            listingType={listingType}
            setListingType={setListingType}
            />
          

         
            <Marketplacegrid 
              bookListings={bookListings}
              selectedCategory={selectedCategory}
              searchTitle={searchTitle}
              priceRange={priceRange}
              listingType={listingType}
            />
          </div>
        {/* ==================== 6. RECOMMENDED BOOKS (HORIZONTAL LAYOUT) ==================== */}
          <Recommendebook recommendedBooks={recommendedBooks} />

        {/* ==================== 7. RECENT ACTIVITY LOG ==================== */}
        <Activitysection activities={activities} />
      </main>

      {/* ==================== 8. FOOTER ==================== */}
      <Footer />

    </div>
  );
}