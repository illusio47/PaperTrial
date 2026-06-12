import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { BookOpen, User, Mail, Lock, BookMarked, AlertCircle, Loader2, ArrowLeft } from "lucide-react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12 relative overflow-hidden font-sans">
      
      {/* GREEN THEMED AMBIENT BACKGROUND GLOWS (Matching Home & Login) */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#059669_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-100 p-8 relative z-10 transition-all">
        
        {/* BACK TO MAIN LINK */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-emerald-600 transition mb-6 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition group-hover:-translate-x-0.5" /> Back to main market
        </Link>

        {/* EMERALD BRAND IDENTITY HEADER */}
        <div className="text-center mb-8">
          <div className="inline-flex bg-emerald-600 text-white p-3 rounded-2xl shadow-lg shadow-emerald-600/20 mb-4">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Join Paper<span className="text-emerald-600">Trail</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1.5">
            Create your account to start buying, selling, or renting used books.
          </p>
        </div>

        {/* CONDITIONAL ERROR HANDLER CARD */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-xl mb-5 flex items-center gap-2.5 text-sm font-medium animate-pulse">
            <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* REGISTRATION FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Full Name input component */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Alex Mercer"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition text-sm font-medium"
              />
            </div>
          </div>

          {/* Email input component */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@campus.com"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition text-sm font-medium"
              />
            </div>
          </div>

          {/* Password input component */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
                required
                minLength={6}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition text-sm font-medium"
              />
            </div>
          </div>

          {/* Platform Intent Role Select dropdown */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              I want to
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <BookMarked className="w-4 h-4" />
              </div>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-slate-800 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition text-sm font-medium appearance-none cursor-pointer"
              >
                <option value="buyer">Buy Books & Rent</option>
                <option value="seller">Sell Books Only</option>
                <option value="both">Buy, Sell & Rent Everything</option>
              </select>
              {/* Custom SVG chevron arrow for custom selection layouts */}
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          {/* EMERALD SUBMIT ACTION */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold text-sm transition duration-200 shadow-md shadow-emerald-600/10 flex items-center justify-center gap-2 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating Digital Identity...</span>
              </>
            ) : (
              <span>Create Free Account</span>
            )}
          </button>

        </form>

        {/* BOTTOM REDIRECT TO LOGIN */}
        <p className="text-center mt-8 text-sm text-slate-500 font-medium">
          Already have an account? 
          <Link
            to="/login"
            className="ml-1.5 text-emerald-600 hover:text-emerald-500 font-bold transition underline underline-offset-4 decoration-emerald-600/30"
          >
            Login Instead
          </Link>
        </p>

      </div>
    </div>
  );
}