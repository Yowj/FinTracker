import { useState, useMemo } from "react";
import { Link } from "react-router";
import { User, Mail, Lock, Loader2 } from "lucide-react";
import useSignup from "../hooks/useSignup";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");

  const { signupMutation, isPending, error } = useSignup();

  const isValidEmail = useMemo(() => {
    if (!formData.email) return true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(formData.email);
  }, [formData.email]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const passwordsMatch = confirmPassword === formData.password && confirmPassword !== "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== confirmPassword) {
      return;
    }
    signupMutation(formData);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Mountains */}
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <path fill="rgba(102, 51, 153, 0.6)" d="M0,400 L0,250 Q200,150 400,200 T800,180 T1200,220 T1440,200 L1440,400 Z" />
          <path fill="rgba(75, 35, 130, 0.7)" d="M0,400 L0,300 Q300,200 600,280 T1200,260 L1440,300 L1440,400 Z" />
          <path fill="rgba(50, 25, 100, 0.8)" d="M0,400 L0,350 Q400,280 800,320 T1440,340 L1440,400 Z" />
        </svg>

        {/* Clouds */}
        <div className="absolute top-[20%] left-[10%] opacity-40">
          <svg width="120" height="60" viewBox="0 0 120 60">
            <ellipse cx="30" cy="40" rx="30" ry="20" fill="rgba(100, 80, 140, 0.8)" />
            <ellipse cx="60" cy="35" rx="35" ry="25" fill="rgba(100, 80, 140, 0.8)" />
            <ellipse cx="90" cy="40" rx="30" ry="20" fill="rgba(100, 80, 140, 0.8)" />
          </svg>
        </div>
        <div className="absolute top-[30%] right-[15%] opacity-30">
          <svg width="100" height="50" viewBox="0 0 100 50">
            <ellipse cx="25" cy="35" rx="25" ry="15" fill="rgba(80, 60, 120, 0.8)" />
            <ellipse cx="50" cy="30" rx="30" ry="20" fill="rgba(80, 60, 120, 0.8)" />
            <ellipse cx="75" cy="35" rx="25" ry="15" fill="rgba(80, 60, 120, 0.8)" />
          </svg>
        </div>

        {/* Stars */}
        <div className="absolute top-[15%] left-[30%] w-2 h-2 bg-white rounded-full opacity-80" />
        <div className="absolute top-[25%] left-[50%] w-1.5 h-1.5 bg-white rounded-full opacity-60" />
        <div className="absolute top-[10%] right-[25%] w-2 h-2 bg-white rounded-full opacity-70" />
        <div className="absolute top-[35%] right-[35%] w-1 h-1 bg-white rounded-full opacity-50" />
        <div className="absolute top-[20%] right-[10%] w-1.5 h-1.5 bg-white rounded-full opacity-60" />

        {/* Shooting stars */}
        <div className="absolute top-[20%] right-[20%] w-20 h-0.5 bg-gradient-to-r from-white to-transparent rotate-[135deg] opacity-60" />
        <div className="absolute top-[40%] right-[5%] w-16 h-0.5 bg-gradient-to-r from-white to-transparent rotate-[135deg] opacity-50" />
        <div className="absolute top-[15%] left-[15%] w-12 h-0.5 bg-gradient-to-r from-white to-transparent rotate-[135deg] opacity-40" />
      </div>

      {/* Signup Card */}
      <div className="relative z-10 w-full max-w-md mx-4 rounded-lg overflow-hidden shadow-2xl">
        {/* Top Purple Section */}
        <div
          className="relative h-48 flex flex-col items-center justify-center text-white overflow-hidden"
          style={{
            background: "linear-gradient(180deg, #4a3f8a 0%, #6b5b95 50%, #8b7aa8 100%)"
          }}
        >
          {/* Card mountains */}
          <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 400 100" preserveAspectRatio="none">
            <path fill="rgba(90, 70, 150, 0.8)" d="M0,100 L0,60 L80,30 L160,70 L240,20 L320,60 L400,40 L400,100 Z" />
            <path fill="rgba(70, 50, 130, 0.9)" d="M0,100 L0,80 L100,50 L200,80 L300,45 L400,70 L400,100 Z" />
          </svg>

          {/* Moon */}
          <div className="absolute top-6 right-12 w-14 h-14 rounded-full bg-gradient-to-br from-purple-200 to-purple-400 opacity-60" />

          {/* Stars in card */}
          <div className="absolute top-4 left-10 w-1 h-1 bg-white rounded-full opacity-70" />
          <div className="absolute top-10 left-20 w-1.5 h-1.5 bg-white rounded-full opacity-50" />
          <div className="absolute top-6 right-28 w-1 h-1 bg-white rounded-full opacity-60" />

          {/* Welcome text */}
          <div className="relative z-10 text-center px-8">
            <h1 className="text-2xl font-semibold mb-2">Join FinTracker</h1>
            <p className="text-sm text-purple-200 opacity-80">
              Start your financial journey today
            </p>
          </div>

          {/* Login link */}
          <Link
            to="/login"
            className="absolute bottom-3 text-sm text-purple-200 hover:text-white transition-colors"
          >
            Already have an account? Login
          </Link>
        </div>

        {/* Bottom White Section */}
        <div className="bg-white px-8 py-6">
          <h2 className="text-center text-purple-700 font-semibold tracking-wider text-sm mb-5">
            CREATE ACCOUNT
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}

            {/* Full Name Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4">
                <User className="w-4 h-4 text-purple-400" />
              </span>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 bg-purple-50 border-0 rounded-full text-sm text-gray-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            {/* Email Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4">
                <Mail className="w-4 h-4 text-purple-400" />
              </span>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 bg-purple-50 border-0 rounded-full text-sm text-gray-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>
            {formData.email && !isValidEmail && (
              <p className="text-xs text-red-500 text-center">Please enter a valid email</p>
            )}

            {/* Password Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4">
                <Lock className="w-4 h-4 text-purple-400" />
              </span>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="new-password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 bg-purple-50 border-0 rounded-full text-sm text-gray-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            {/* Confirm Password Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4">
                <Lock className="w-4 h-4 text-purple-400" />
              </span>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                autoComplete="new-password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-purple-50 border-0 rounded-full text-sm text-gray-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>
            {confirmPassword && !passwordsMatch && (
              <p className="text-xs text-red-500 text-center">Passwords do not match</p>
            )}

            {/* Signup Button */}
            <div className="pt-3 flex justify-center">
              <button
                type="submit"
                disabled={isPending || !isValidEmail || (confirmPassword && !passwordsMatch)}
                className="px-10 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-sm font-medium rounded-full hover:from-purple-700 hover:to-purple-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 transition-all"
              >
                {isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "SIGN UP"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
