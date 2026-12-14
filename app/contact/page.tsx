import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import ThemeToggle from "@/app/components/ThemeToggle";
import ContactForm from "@/app/components/ContactForm";

export default function ContactPage() {
  return <main className="contact-page">
    <header className="collection-header"><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><nav><Link href="/shop">Shop all</Link><Link href="/shop/clothing">Clothing</Link><Link href="/shop/accessories">Accessories</Link><Link href="/home">Home</Link></nav><div className="collection-header-actions"><ThemeToggle/><Link className="collection-login" href="/">Sign in <ArrowRight size={15}/></Link></div></header>
    <section className="contact-hero"><span className="eyebrow"><span className="eyebrow-line"/> WE WOULD LOVE TO HEAR FROM YOU</span><h1>Let&apos;s talk <em>good things.</em></h1><p>Questions about an order, a product, or just want to say hello? Send us a note and we will be in touch.</p></section>
    <section className="contact-content"><div className="contact-details"><span className="eyebrow">HERE FOR YOU</span><h2>A real person,<br/><em>on the other end.</em></h2><p className="contact-details-intro">Questions about an order, a product, or just want to say hello? Reach us by email or phone.</p><a className="contact-method" href="mailto:chijiokeheavens@gmail.com"><span><Mail size={19}/></span><div><small>EMAIL US</small><strong>chijiokeheavens@gmail.com</strong></div><ArrowRight size={16}/></a><a className="contact-method" href="tel:+2349076629400"><span><Phone size={19}/></span><div><small>GIVE US A CALL</small><strong>09076629400</strong></div><ArrowRight size={16}/></a><div className="contact-hours"><Mail size={17}/><p><strong>For order questions</strong><br/>Include your order number in your message so we can help you faster.</p></div><div className="contact-note">We are glad you reached out <span>✳</span></div></div><div className="contact-form-card"><span className="eyebrow"><span className="eyebrow-line"/> SEND A NOTE</span><h2>What’s on <em>your mind?</em></h2><p>Your message goes straight to our inbox.</p><ContactForm/></div></section>
    <section className="contact-bottom"><span>Looking for something lovely?</span><Link href="/shop">Explore the collection <ArrowRight size={15}/></Link></section>
    <footer><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><span>Thoughtful things for a life well lived.</span><Link href="/contact">Contact us</Link><span>© 2025 Goodthings Studio</span></footer>
  </main>;
}
