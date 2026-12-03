"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { api, warmUpBackend } from "../lib/axios";
import { useTheme } from "../components/ThemeProvider";

const getErrorMessage = (err: unknown, fallback: string): string => {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as { message?: string } | undefined;
    return data?.message || err.message || fallback;
  }
  if (err instanceof Error) return err.message;
  return fallback;
};

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    warmUpBackend();
  }, []);

  // Reset password states
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState("");
  const [resetError, setResetError] = useState<string | null>(null);
  const [resetSuccess, setResetSuccess] = useState<string | null>(null);
  const [isResetLoading, setIsResetLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await api.post("/auth/login", { email, password });
      const { accessToken, refreshToken, user } =
        response.data.data || response.data || {};

      if (accessToken) localStorage.setItem("citadel_token", accessToken);
      if (refreshToken)
        localStorage.setItem("citadel_refresh_token", refreshToken);
      if (user) localStorage.setItem("citadel_user", JSON.stringify(user));

      router.push("/dashboard");
    } catch (err: unknown) {
      setError(
        getErrorMessage(
          err,
          "Authentication failed. Please check your credentials."
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError(null);
    setResetSuccess(null);

    if (resetNewPassword !== resetConfirmPassword) {
      setResetError("Passwords do not match.");
      return;
    }

    setIsResetLoading(true);
    try {
      const response = await api.post("/auth/reset-password", {
        email: resetEmail,
        newPassword: resetNewPassword,
      });
      if (response.data.success) {
        setResetSuccess("Password reset successfully! You can now log in.");
        setResetEmail("");
        setResetNewPassword("");
        setResetConfirmPassword("");
        setTimeout(() => {
          setIsForgotPassword(false);
          setResetSuccess(null);
        }, 2000);
      }
    } catch (err: unknown) {
      setResetError(getErrorMessage(err, "Failed to reset password."));
    } finally {
      setIsResetLoading(false);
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
              {isForgotPassword ? "Reset Password" : "Sign In"}
            </h2>
          </div>

          {/* Alerts */}
          {!isForgotPassword && error && (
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

          {isForgotPassword && resetError && (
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
              <span>{resetError}</span>
            </div>
          )}

          {isForgotPassword && resetSuccess && (
            <div className="mb-6 p-3 text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 leading-relaxed text-left flex items-start gap-2">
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
                <path d="M12 8v2" />
                <path d="M12 14h.01" />
              </svg>
              <span>{resetSuccess}</span>
            </div>
          )}

          {!isForgotPassword ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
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
                <div className="flex justify-between items-center">
                  <label
                    htmlFor="password"
                    className="text-xs font-medium text-black/70 dark:text-white/70"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgotPassword(true);
                      setResetError(null);
                      setResetSuccess(null);
                    }}
                    className="text-xs font-medium text-black/45 dark:text-white/45 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    disabled={isLoading}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3.5 pr-10 py-2.5 text-sm font-sans bg-transparent border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white text-black dark:text-white placeholder-black/35 dark:placeholder-white/25 focus:outline-none focus:ring-0 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/45 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                    tabIndex={-1}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 w-full flex items-center justify-center py-3 text-sm font-medium text-white dark:text-black bg-black dark:bg-white hover:bg-black/85 dark:hover:bg-zinc-200 transition-colors cursor-pointer disabled:opacity-50"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          ) : (
            <form
              onSubmit={handleResetPassword}
              className="flex flex-col gap-5 text-left animate-fade-in"
            >
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="resetEmail"
                  className="text-xs font-medium text-black/70 dark:text-white/70"
                >
                  Email Address
                </label>
                <input
                  id="resetEmail"
                  type="email"
                  required
                  disabled={isResetLoading}
                  className="w-full px-3.5 py-2.5 text-sm font-sans bg-transparent border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white text-black dark:text-white placeholder-black/35 dark:placeholder-white/25 focus:outline-none focus:ring-0 transition-colors"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Enter registered email"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="resetNewPassword"
                  className="text-xs font-medium text-black/70 dark:text-white/70"
                >
                  New Password
                </label>
                <input
                  id="resetNewPassword"
                  type="password"
                  required
                  disabled={isResetLoading}
                  className="w-full px-3.5 py-2.5 text-sm font-sans bg-transparent border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white text-black dark:text-white placeholder-black/35 dark:placeholder-white/25 focus:outline-none focus:ring-0 transition-colors"
                  value={resetNewPassword}
                  onChange={(e) => setResetNewPassword(e.target.value)}
                  placeholder="Enter new password"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="resetConfirmPassword"
                  className="text-xs font-medium text-black/70 dark:text-white/70"
                >
                  Confirm New Password
                </label>
                <input
                  id="resetConfirmPassword"
                  type="password"
                  required
                  disabled={isResetLoading}
                  className="w-full px-3.5 py-2.5 text-sm font-sans bg-transparent border border-black/15 dark:border-white/15 focus:border-black dark:focus:border-white text-black dark:text-white placeholder-black/35 dark:placeholder-white/25 focus:outline-none focus:ring-0 transition-colors"
                  value={resetConfirmPassword}
                  onChange={(e) => setResetConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                />
              </div>

              <div className="flex gap-3 mt-2">
                <button
                  type="button"
                  disabled={isResetLoading}
                  onClick={() => {
                    setIsForgotPassword(false);
                    setResetEmail("");
                    setResetNewPassword("");
                    setResetConfirmPassword("");
                    setResetError(null);
                    setResetSuccess(null);
                  }}
                  className="w-1/2 py-3 border border-black/20 dark:border-white/20 text-sm font-medium text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isResetLoading}
                  className="w-1/2 py-3 text-sm font-medium text-white dark:text-black bg-black dark:bg-white hover:bg-black/85 dark:hover:bg-zinc-200 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isResetLoading ? "Resetting..." : "Submit"}
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 text-center text-xs text-black/55 dark:text-white/50">
            {!isForgotPassword ? (
              <>
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="text-black dark:text-white font-medium hover:underline transition-colors"
                >
                  Create account
                </Link>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsForgotPassword(false);
                  setResetEmail("");
                  setResetNewPassword("");
                  setResetConfirmPassword("");
                  setResetError(null);
                  setResetSuccess(null);
                }}
                className="text-black dark:text-white font-medium hover:underline transition-colors cursor-pointer"
              >
                Back to Sign In
              </button>
            )}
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

export default LoginPage;
