"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import AdoreLogoMark from "@/components/AdoreLogoMark";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 16 16" width="16">
      <path d="M2.5 8h10.5M9 4l4 4-4 4" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 20 20" width="17">
      {open ? (
        <>
          <path d="M2 10s2.8-4.5 8-4.5S18 10 18 10s-2.8 4.5-8 4.5S2 10 2 10Z" stroke="currentColor" />
          <circle cx="10" cy="10" r="2.2" stroke="currentColor" />
        </>
      ) : (
        <>
          <path
            d="M3 3l14 14M7.1 5.9A8.6 8.6 0 0 1 10 5.5c5.2 0 8 4.5 8 4.5a13 13 0 0 1-2.2 2.6M12.7 14.1a8.7 8.7 0 0 1-2.7.4C4.8 14.5 2 10 2 10a13 13 0 0 1 2.1-2.6"
            stroke="currentColor"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" height="16" viewBox="0 0 24 24" width="16">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}

function AuthIllustration({ name, mode }: { name: string; mode: "login" | "signup" }) {
  const displayName = name.trim() || (mode === "login" ? "you" : "friend");

  return (
    <div className="auth-story-panel">
      <div className="auth-orbit auth-orbit-one" />
      <div className="auth-orbit auth-orbit-two" />
      <div className="auth-story-copy">
        <p className="auth-story-kicker">Your story starts here</p>
        <h2>
          Beautiful things are waiting to be{" "}
          <em>made by you.</em>
        </h2>
      </div>

      <div className="auth-letter-stack">
        <div className="auth-paper auth-paper-back" />
        <div className="auth-paper auth-paper-middle" />
        <div className="auth-paper auth-paper-front">
          <span className="auth-letter-date">A note for today</span>
          <p>Dear {displayName},</p>
          <h3>
            The love you feel deserves more than a message.
          </h3>
          <p className="auth-letter-small">
            Let’s turn it into something they’ll remember.
          </p>
          <div className="auth-letter-signature">With love, AdoreUoy</div>
          <span className="auth-letter-heart" aria-hidden="true">
            <svg fill="none" viewBox="0 0 34 31">
              <path d="M17 28S3 20 3 9.5C3 1 14 0 17 7.5 20 0 31 1 31 9.5 31 20 17 28 17 28Z" stroke="currentColor" />
            </svg>
          </span>
        </div>
      </div>

      <p className="auth-side-note">
        One person. One feeling.<br />One unforgettable little moment.
      </p>
    </div>
  );
}

export default function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="auth-page">
      <Link
        aria-label="Return to AdoreUoy home"
        className="wordmark auth-wordmark inline-flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02]"
        href="/"
      >
        <AdoreLogoMark size={26} variant="cream" priority />
        <span>
          Adore<span>Uoy</span><i>.</i>
        </span>
      </Link>

      <AuthIllustration mode={mode} name={name} />

      <section className="auth-form-panel">
        <div className="auth-form-wrap">
          <div className="auth-form-heading">
            <p className="eyebrow">{isSignup ? "A beautiful beginning" : "Welcome back"}</p>
            <h1>{isSignup ? "Create your little corner." : "Continue your story."}</h1>
            <p>
              {isSignup
                ? "Make something meaningful for someone who means everything."
                : "Your drafts, memories, and moments are right where you left them."}
            </p>
          </div>

          {submitted ? (
            <div className="auth-success" role="status">
              <span>
                <svg aria-hidden="true" fill="none" viewBox="0 0 46 46">
                  <circle cx="23" cy="23" r="22" stroke="currentColor" />
                  <path d="m14 23 6 6 13-14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h2>{isSignup ? "Your space is ready." : "Welcome back."}</h2>
              <p>
                {isSignup
                  ? "Now let’s create something beautiful for someone you love."
                  : "Your beautiful unfinished things are waiting for you."}
              </p>
              <Link className="primary-button primary-button-large" href="/dashboard">
                Enter AdoreUoy <ArrowIcon />
              </Link>
            </div>
          ) : (
            <>
              <button className="google-button" type="button">
                <span><GoogleIcon /></span> Continue with Google
              </button>
              <div className="auth-divider">
                <span>or continue with email</span>
              </div>

              <form className="auth-form" onSubmit={handleSubmit}>
                {isSignup && (
                  <label>
                    Your name
                    <input
                      autoComplete="name"
                      onChange={(event) => setName(event.target.value)}
                      placeholder="What should we call you?"
                      required
                      type="text"
                      value={name}
                    />
                  </label>
                )}
                <label>
                  Email address
                  <input
                    autoComplete="email"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    type="email"
                    value={email}
                  />
                </label>
                <label>
                  <span className="flex items-center justify-between">
                    Password
                    {!isSignup && (
                      <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Password reset link sent to your email."); }}>
                        Forgot password?
                      </a>
                    )}
                  </span>
                  <span className="password-field">
                    <input
                      autoComplete={isSignup ? "new-password" : "current-password"}
                      minLength={8}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder={isSignup ? "At least 8 characters" : "Enter your password"}
                      required
                      type={showPassword ? "text" : "password"}
                      value={password}
                    />
                    <button
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword(!showPassword)}
                      type="button"
                    >
                      <EyeIcon open={showPassword} />
                    </button>
                  </span>
                </label>

                {isSignup ? (
                  <label className="auth-check">
                    <input required type="checkbox" />
                    <span>
                      I agree to the <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.
                    </span>
                  </label>
                ) : (
                  <label className="auth-check">
                    <input type="checkbox" />
                    <span>Keep me signed in on this device</span>
                  </label>
                )}

                <button className="primary-button primary-button-large auth-submit" type="submit">
                  {isSignup ? "Create my account" : "Sign in"} <ArrowIcon />
                </button>
              </form>
            </>
          )}

          {!submitted && (
            <p className="auth-switch">
              {isSignup ? "Already have a space?" : "New to AdoreUoy?"}{" "}
              <Link href={isSignup ? "/login" : "/signup"}>
                {isSignup ? "Sign in" : "Create an account"}
              </Link>
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export function LoginPage() {
  return <AuthPage mode="login" />;
}

export function SignupPage() {
  return <AuthPage mode="signup" />;
}
