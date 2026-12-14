import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import ThemeToggle from "@/app/components/ThemeToggle";
import ContactForm from "@/app/components/ContactForm";

export default function ContactPage() {
  return <main className="contact-page">
    <header className="collection-header"><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><nav><Link href="/shop">Shop all</Link><Link href="/shop/clothing">Clothing</Link><Link href="/shop/accessories">Accessories</Link><Link href="/home">Home</Link></nav><div className="collection-header-actions"><ThemeToggle/><Link className="collection-login" href="/">Sign in <ArrowRight size={15}/></Link></div></header>
    <section className="contact-hero"><span className="eyebrow"><span className="eyebrow-line"/> CONTACT CUSTOMER SUPPORT</span><h1>Contact <em>our team.</em></h1><p>For order assistance, product information, or general enquiries, contact our team using the details below.</p></section>
    <section className="contact-content"><div className="contact-details"><span className="eyebrow">CONTACT DETAILS</span><h2>How can we<br/><em>assist you?</em></h2><p className="contact-details-intro">Choose email or phone and our team will assist with your enquiry.</p><a className="contact-method" href="mailto:chijiokeheavens@gmail.com"><span><Mail size={19}/></span><div><small>EMAIL</small><strong>chijiokeheavens@gmail.com</strong></div><ArrowRight size={16}/></a><a className="contact-method" href="tel:+2349076629400"><span><Phone size={19}/></span><div><small>PHONE</small><strong>09076629400</strong></div><ArrowRight size={16}/></a><div className="contact-hours"><Mail size={17}/><p><strong>Order enquiries</strong><br/>Please include your order number in your message.</p></div><div className="contact-note"><Mail size={15}/> Customer support</div></div><div className="contact-form-card"><span className="eyebrow"><span className="eyebrow-line"/> SEND A MESSAGE</span><h2>Contact <em>our team.</em></h2><p>Your message goes directly to our inbox.</p><ContactForm/></div></section>
    <section className="contact-bottom"><span>Explore the collection</span><Link href="/shop">View products <ArrowRight size={15}/></Link></section>
    <footer><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><span>Considered products for everyday living.</span><Link href="/contact">Contact us</Link><span>© 2026 Goodthings Studio</span></footer>
  </main>;
}
