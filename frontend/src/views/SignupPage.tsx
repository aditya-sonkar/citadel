"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { api, warmUpBackend } from "../lib/axios";
import { useTheme } from "../components/ThemeProvider";

const getSignupErrorMessage = (err: unknown): string => {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as
      | { message?: string; errors?: Array<{ message: string }> }
      | undefined;
    if (data?.errors && Array.isArray(data.errors) && data.errors.length > 0) {
      return data.errors[0].message;
    }
    return (
      data?.message ||
      err.message ||
      "Registration failed. Please check the inputs."
    );
  }
  if (err instanceof Error) return err.message;
  return "Registration failed. Please check the inputs.";
};

const SignupPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    warmUpBackend();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await api.post("/auth/register", { name, email, password });

      const loginResponse = await api.post("/auth/login", { email, password });
      const { accessToken, refreshToken, user } =
        loginResponse.data.data || loginResponse.data || {};

      if (accessToken) localStorage.setItem("citadel_token", accessToken);
      if (refreshToken)
        localStorage.setItem("citadel_refresh_token", refreshToken);
      if (user) localStorage.setItem("citadel_user", JSON.stringify(user));

      router.push("/dashboard");
    } catch (err: unknown) {
      setError(getSignupErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col font-sans text-black dark:text-white bg-[#fafafa] dark:bg-[#010100] selection:bg-white/10 antialiased transition-colors duration-300 relative overflow-hidden">
      {/* Header */}
      <header className="w-full z-10 px-6 py-6 md:px-[30px] md:pt-[30px] flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 select-none text-black dark:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-[18px] w-[18px] shrink-0"
            fill="currentColor"
          >
            <rect
              x="9.4"
              y="2.6"
              width="5.2"
              height="5.2"
              transform="rotate(45 12 5.2)"
            />
            <rect
              x="2.6"
              y="9.4"
              width="5.2"
              height="5.2"
              transform="rotate(45 5.2 12)"
            />
            <rect
              x="16.2"
              y="9.4"
              width="5.2"
              height="5.2"
              transform="rotate(45 18.8 12)"
            />
            <rect
              x="9.4"
              y="16.2"
              width="5.2"
              height="5.2"
              transform="rotate(45 12 18.8)"
            />
          </svg>
          <span className="text-lg font-medium tracking-tight">Citadel</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-center w-[34px] h-[34px] border border-black/10 dark:border-white/15 text-black/50 dark:text-white/60 hover:text-black dark:hover:text-white hover:border-black/30 dark:hover:border-white/30 transition-all cursor-pointer select-none"
            title="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <Link
            href="/"
            className="text-xs font-medium text-black/60 dark:text-white/70 hover:text-black dark:hover:text-white border border-black/10 dark:border-white/15 bg-white dark:bg-[#0C0D0D] px-4 py-2 hover:border-black/30 dark:hover:border-white/30 transition-colors h-[34px] flex items-center justify-center"
          >
            Back to site
          </Link>
        </div>
      </header>

      {/* Main card */}
      <main className="z-10 flex-grow flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-white dark:bg-[#0C0D0D] border border-black/10 dark:border-white/[0.12] p-8 md:p-10 w-full max-w-[420px] shadow-2xl font-sans"
        >
          {/* Title */}
          <div className="flex flex-col items-center mb-8 text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#3182ce] mb-2">
              Secure Portal
            </span>
            <h2 className="font-medium tracking-tight text-2xl md:text-3xl text-black dark:text-white">
              Sign Up
            </h2>
          </div>

          {error && (
            <div className="mb-6 p-3 text-xs text-rose-600 dark:text-rose-400 bg-rose-500/10 border border-rose-500/20 leading-relaxed text-left flex items-start gap-2">
              <svg
                className="w-4 h-4 mt-0.5 shrink-0"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-xs font-medium text-black/70 dark:text-white/70"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                disabled={isLoading}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3.5 py-2.5 text-sm font-sans bg-transparent border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white text-black dark:text-white placeholder-black/35 dark:placeholder-white/25 focus:outline-none focus:ring-0 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-xs font-medium text-black/70 dark:text-white/70"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                disabled={isLoading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-3.5 py-2.5 text-sm font-sans bg-transparent border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white text-black dark:text-white placeholder-black/35 dark:placeholder-white/25 focus:outline-none focus:ring-0 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="text-xs font-medium text-black/70 dark:text-white/70"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                disabled={isLoading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full px-3.5 py-2.5 text-sm font-sans bg-transparent border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white text-black dark:text-white placeholder-black/35 dark:placeholder-white/25 focus:outline-none focus:ring-0 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full flex items-center justify-center py-3 text-sm font-medium text-white dark:text-black bg-black dark:bg-white hover:bg-black/85 dark:hover:bg-zinc-200 transition-colors cursor-pointer disabled:opacity-50"
            >
              {isLoading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-black/55 dark:text-white/50">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-black dark:text-white font-medium hover:underline transition-colors"
            >
              Sign in
            </Link>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full z-10 px-6 pb-6 md:px-[30px] md:pb-[30px] flex items-center justify-between text-xs text-black/40 dark:text-white/35">
        <span>© 2026 Citadel Platform.</span>
        <div className="flex gap-4">
          <a
            href="https://github.com"
            className="hover:text-black dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            className="hover:text-black dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
};

export default SignupPage;
