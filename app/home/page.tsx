import Link from "next/link";
import { ArrowRight, House } from "lucide-react";
import { products } from "@/lib/products";
import ThemeToggle from "@/app/components/ThemeToggle";

export default function HomeCollectionPage() {
  const homeProducts = products.filter((product) => product.category === "Home");
  return <main className="collection-page">
    <header className="collection-header">
      <Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link>
      <nav><Link href="/shop">Shop all</Link><Link href="/shop/clothing">Clothing</Link><Link href="/shop/accessories">Accessories</Link><Link className="selected" href="/home">Home</Link><Link href="/contact">Contact</Link></nav>
      <div className="collection-header-actions"><ThemeToggle/><Link className="collection-login" href="/">Sign in <ArrowRight size={15}/></Link></div>
    </header>
    <section className="collection-hero home-collection-hero">
      <div><span className="eyebrow"><House size={15}/><span className="eyebrow-line"/> HOME COLLECTION</span><h1>Considered design<br/><em>for the home.</em></h1><p>Explore functional homeware selected for quality, practical use, and timeless design.</p></div>
      <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90" alt="A calm, sunlit living room"/>
    </section>
    <section className="collection-products">
      <div className="collection-title"><div><span className="eyebrow"><House size={14}/> HOME PRODUCTS</span><h2>Homeware for <em>everyday use.</em></h2></div><span>{homeProducts.length} products</span></div>
      <div className="simple-product-grid">{homeProducts.map((product) => <Link className="simple-product-card" href={`/products/${product.id}`} key={product.id}><div className="simple-product-image"><img src={product.image} alt={product.name}/><span>View product <ArrowRight size={14}/></span></div><div><h3>{product.name}</h3><p>{product.color} | ${product.price.toFixed(2)}</p><small>{product.description}</small></div></Link>)}</div>
    </section>
    <footer className="collection-footer"><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><Link href="/shop">View all products <ArrowRight size={15}/></Link></footer>
  </main>;
}
