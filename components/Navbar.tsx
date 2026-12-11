"use client";

import { logout } from "@/lib/auth-actions";
import type { AuthSession } from "@/lib/auth/server";
import Link from "next/link";
import { useState } from "react";

export default function Navbar({ session }: { session: AuthSession | null }) {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  async function handleLogout() {
    setLogoutError(null);

    try {
      const result = await logout();
      if (result?.error) {
        setLogoutError(result.error);
      }
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "Unable to sign out."
      );
    }
  }

  return (
    <nav className="bg-slate-800 border-b border-slate-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-primary text-xl font-bold">
              EventPlanner
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/events"
              className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Events
            </Link>
            {session ? (
              <>
                <Link
                  href="/my-events"
                  className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  My Events
                </Link>
                <Link
                  href="/events/create"
                  className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Create Event
                </Link>
                <span className="text-sm text-muted">
                  Signed in as{" "}
                  <span className="font-medium text-foreground">
                    {session.user.name || session.user.email}
                  </span>
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleLogout}
                    className="bg-primary text-background px-4 py-2 rounded-md cursor-pointer text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Logout
                  </button>
                  {logoutError && (
                    <p role="alert" className="text-sm text-red-300">
                      {logoutError}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  href="/login"
                  className="bg-primary text-background px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Sign in with Github
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              className="text-foreground hover:text-primary focus:outline-none focus:text-primary"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                href="/events"
                className="text-foreground hover:text-primary px-3 py-2 rounded-md 
              text-base block font-medium transition-colors"
              >
                Events
              </Link>
              {session && (
                <>
                  <Link
                    href="/my-events"
                    className="text-foreground hover:text-primary px-3 py-2 rounded-md text-base block font-medium transition-colors"
                  >
                    My Events
                  </Link>
                  <p className="px-3 py-2 text-sm text-muted">
                    Signed in as{" "}
                    <span className="font-medium text-foreground">
                      {session.user.name || session.user.email}
                    </span>
                  </p>
                </>
              )}
              <Link
                href="/events/create"
                className="text-foreground hover:text-primary block px-3 py-2 rounded-md text-base font-medium transition-colors"
              >
                Create Event
              </Link>
              <div className="flex items-center space-x-2">
                {session ? (
                  <div className="flex items-center space-x-2">
                    <button
                    onClick={handleLogout}
                      className="bg-primary text-background px-4 py-2 rounded-md cursor-pointer text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                      Logout
                    </button>
                    {logoutError && (
                    <p role="alert" className="text-sm text-red-300">
                      {logoutError}
                    </p>
                    )}
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="bg-primary text-background px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Sign in with Github
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
