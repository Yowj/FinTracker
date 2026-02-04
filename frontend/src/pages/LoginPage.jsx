import { useState } from "react";
import { Link } from "react-router";
import { User, Lock, Loader2 } from "lucide-react";
import useLogin from "../hooks/useLogin";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(false);

  const { loginMutation, isPending, error } = useLogin();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    loginMutation(formData);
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

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md mx-4 rounded-lg overflow-hidden shadow-2xl">
        {/* Top Purple Section */}
        <div
          className="relative h-56 flex flex-col items-center justify-center text-white overflow-hidden"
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
          <div className="absolute top-8 right-16 w-16 h-16 rounded-full bg-gradient-to-br from-purple-200 to-purple-400 opacity-60" />

          {/* Stars in card */}
          <div className="absolute top-6 left-12 w-1 h-1 bg-white rounded-full opacity-70" />
          <div className="absolute top-12 left-24 w-1.5 h-1.5 bg-white rounded-full opacity-50" />
          <div className="absolute top-8 right-32 w-1 h-1 bg-white rounded-full opacity-60" />

          {/* Welcome text */}
          <div className="relative z-10 text-center px-8">
            <h1 className="text-2xl font-semibold mb-3">Welcome to FinTracker</h1>
            <p className="text-sm text-purple-200 opacity-80">
              Track your finances with ease. Monitor expenses, income, and achieve your financial goals.
            </p>
          </div>

          {/* Create Account link */}
          <Link
            to="/signup"
            className="absolute bottom-4 text-sm text-purple-200 hover:text-white transition-colors"
          >
            Create Account
          </Link>
        </div>

        {/* Bottom White Section */}
        <div className="bg-white px-8 py-8">
          <h2 className="text-center text-purple-700 font-semibold tracking-wider text-sm mb-6">
            USER LOGIN
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}

            {/* Email Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4">
                <User className="w-4 h-4 text-purple-400" />
              </span>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Username"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 bg-purple-50 border-0 rounded-full text-sm text-gray-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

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
                autoComplete="current-password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 bg-purple-50 border-0 rounded-full text-sm text-gray-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-purple-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-purple-300 text-purple-600 focus:ring-purple-500"
                />
                Remember
              </label>
              <Link to="/forgot-password" className="text-purple-400 hover:text-purple-600">
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                disabled={isPending}
                className="px-10 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-sm font-medium rounded-full hover:from-purple-700 hover:to-purple-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 transition-all"
              >
                {isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "LOGIN"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
