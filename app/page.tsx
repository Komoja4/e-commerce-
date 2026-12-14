"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Mail } from "lucide-react";
import ThemeToggle from "@/app/components/ThemeToggle";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Opening the collection...");
    window.setTimeout(() => router.push("/home"), 450);
  }
  return <main className="login-page">
    <ThemeToggle/>
    <div className="login-art"><div className="login-art-photo"/><Link className="wordmark login-logo" href="/">good<span>things</span><i>®</i></Link><div className="login-art-caption"><span className="eyebrow">THE GOODTHINGS COLLECTION</span><h1>Thoughtful design.<br/><em>Everyday function.</em></h1><p>Considered products for work, home, and daily life.</p></div></div>
    <section className="login-content"><Link className="wordmark login-mobile-logo" href="/">good<span>things</span><i>®</i></Link><div className="login-form-wrap"><div className="eyebrow"><span className="eyebrow-line"/> ACCOUNT SIGN-IN</div><h2>Welcome <em>back.</em></h2><p className="login-intro">Sign in to access your account.</p><form className="login-form" onSubmit={signIn}><label>Email address<input type="email" required placeholder="you@example.com" autoComplete="email"/></label><label>Password<div className="password-field"><input type={showPassword ? "text" : "password"} required minLength={4} placeholder="Enter your password" autoComplete="current-password"/><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label><div className="login-options"><label className="remember-option"><input type="checkbox"/> Keep me signed in</label><button type="button" onClick={() => setMessage("Password recovery is not available in this demo.")}>Forgot password?</button></div><button className="primary-button login-submit">Sign in <ArrowRight size={16}/></button>{message && <p className="login-message">{message}</p>}</form><div className="login-divider"><span/>or<span/></div><p className="create-account">New customer? <Link href="/home">Browse the collection <ArrowRight size={14}/></Link></p><Link className="login-foot" href="/contact"><Mail size={14}/> Contact customer support</Link></div></section>
  </main>;
}
