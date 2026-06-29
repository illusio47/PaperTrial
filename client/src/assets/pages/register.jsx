import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { BookOpen, User, Mail, Lock, BookMarked, AlertCircle, Loader2, ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";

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
      await api.post(
        "http://localhost:5000/api/auth/register",
        form
      );

      toast.success("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed"
      );
      toast.error("Failed to create account.", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080E10] flex items-center justify-center px-4 py-12 relative overflow-hidden font-sans isolation-isolate">
      
      {/* Injecting Localized Keyframe Styles for Animated Aurora Mesh Background */}
      <style>{`
        @keyframes aurora-shift-1 {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(70px, -50px) scale(1.25); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes aurora-shift-2 {
          0% { transform: translate(0px, 0px) scale(1.1); }
          50% { transform: translate(-60px, 60px) scale(0.95); }
          100% { transform: translate(0px, 0px) scale(1.1); }
        }
        .animate-aurora-1 { animation: aurora-shift-1 22s infinite alternate ease-in-out; }
        .animate-aurora-2 { animation: aurora-shift-2 28s infinite alternate ease-in-out; }
        .aurora-glass-card {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
      `}</style>

      {/* Premium Tech Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#080E10_90%)] pointer-events-none"></div>

      {/* Animated Aurora Fluid Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 blur-[100px] animate-aurora-1"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-emerald-600/15 to-teal-500/20 blur-[120px] animate-aurora-2"></div>
      </div>

      <div className="w-full max-w-md aurora-glass-card rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8 sm:p-10 relative z-10 transition-all duration-300 hover:border-slate-700/40">
        
        {/* BACK TO MAIN LINK */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition-colors duration-200 mb-8 group self-start"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" /> 
          <span>Back to main market</span>
        </Link>

        {/* EMERALD BRAND IDENTITY HEADER */}
        <div className="text-center mb-8">
          <div className="inline-flex bg-gradient-to-tr from-emerald-600 to-cyan-500 text-white p-3 rounded-2xl shadow-lg shadow-emerald-900/30 mb-4 transform transition-transform duration-300 hover:rotate-6">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight antialiased">
            Join Paper<span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Trail</span>
          </h1>
          <p className="text-slate-400 text-sm mt-2 font-medium">
            Create your account to start buying, selling, or renting used books.
          </p>
        </div>

        {/* CONDITIONAL ERROR HANDLER CARD */}
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-300 p-4 rounded-xl mb-6 flex items-center gap-3 text-sm font-medium animate-pulse">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* REGISTRATION FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Full Name input component */}
          <div className="group/field">
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">
              Full Name
            </label>
            <div className="relative rounded-xl p-[1px] bg-slate-800 focus-within:bg-gradient-to-r focus-within:from-emerald-500 focus-within:to-cyan-500 transition-all duration-300">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within/field:text-emerald-400">
                <User className="w-4 h-4 transition-colors duration-300" />
              </div>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Alex Mercer"
                required
                className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] pl-10 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium antialiased"
              />
            </div>
          </div>

          {/* Email input component */}
          <div className="group/field">
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">
              Email Address
            </label>
            <div className="relative rounded-xl p-[1px] bg-slate-800 focus-within:bg-gradient-to-r focus-within:from-emerald-500 focus-within:to-cyan-500 transition-all duration-300">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within/field:text-emerald-400">
                <Mail className="w-4 h-4 transition-colors duration-300" />
              </div>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@campus.com"
                required
                className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] pl-10 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium antialiased"
              />
            </div>
          </div>

          {/* Password input component */}
          <div className="group/field">
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">
              Password
            </label>
            <div className="relative rounded-xl p-[1px] bg-slate-800 focus-within:bg-gradient-to-r focus-within:from-emerald-500 focus-within:to-cyan-500 transition-all duration-300">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within/field:text-emerald-400">
                <Lock className="w-4 h-4 transition-colors duration-300" />
              </div>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
                required
                minLength={6}
                className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] pl-10 pr-4 py-3.5 focus:outline-none transition-all text-sm font-medium antialiased"
              />
            </div>
          </div>

          {/* EMERALD SUBMIT ACTION */}
          <div className="pt-2 relative group/btn">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300" />
            <button
              type="submit"
              disabled={loading}
              className="w-full relative bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating Digital Identity...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </div>

        </form>

        {/* BOTTOM REDIRECT TO LOGIN */}
        <p className="text-center mt-8 text-sm text-slate-400 font-medium">
          Already have an account? 
          <Link
            to="/login"
            className="ml-1.5 text-emerald-400 hover:text-cyan-400 font-bold transition-colors underline underline-offset-4 decoration-emerald-500/30"
          >
            Login Instead
          </Link>
        </p>

      </div>
    </div>
  );
}