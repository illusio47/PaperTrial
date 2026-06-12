import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { BookOpen, Mail, Lock, AlertCircle, Loader2, ArrowLeft } from "lucide-react";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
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
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      login(res.data.user, res.data.token);

      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12 relative overflow-hidden font-sans">
      
      {/* 1. GREEN THEMED AMBIENT BACKGROUND GLOWS (Matching Home Page) */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#059669_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -ml-20 -mt-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl -mr-20 -mb-20"></div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 p-8 relative z-10 transition-all">
        
        {/* BACK TO HOME SHORTCUT */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-emerald-600 transition mb-6 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition group-hover:-translate-x-0.5" /> Back to main market
        </Link>

        {/* 2. EMERALD BRAND IDENTITY HEADER */}
        <div className="text-center mb-8">
          <div className="inline-flex bg-emerald-600 text-white p-3 rounded-2xl shadow-lg shadow-emerald-600/20 mb-4">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Paper<span className="text-emerald-600">Trail</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1.5">
            Welcome back! Sign in to manage your book listings.
          </p>
        </div>

        {/* 3. CONDITIONAL ERROR HANDLER CARD */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-xl mb-5 flex items-center gap-2.5 text-sm font-medium animate-pulse">
            <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* 4. DRIVEN CORE SECURE LOGIN FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Email input component */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4 group-focus-within:text-emerald-500 transition" />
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
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Password
              </label>
              <a href="#forgot" className="text-xs font-bold text-emerald-600 hover:text-emerald-500 transition">
                Forgot?
              </a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition text-sm font-medium"
              />
            </div>
          </div>

          {/* 5. EMERALD SUBMIT ACTION */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold text-sm transition duration-200 shadow-md shadow-emerald-600/10 flex items-center justify-center gap-2 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying Security Token...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>

        </form>

        {/* 6. BOTTOM REDIRECT TO REGISTER */}
        <p className="text-center mt-8 text-sm text-slate-500 font-medium">
          Don't have an account yet? 
          <Link
            to="/register"
            className="ml-1.5 text-emerald-600 hover:text-emerald-500 font-bold transition underline underline-offset-4 decoration-emerald-600/30"
          >
            Register Here
          </Link>
        </p>

      </div>
    </div>
  );
}