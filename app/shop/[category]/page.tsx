import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BriefcaseBusiness, House, Shirt } from "lucide-react";
import { products } from "@/lib/products";
import ThemeToggle from "@/app/components/ThemeToggle";

const categoryNames: Record<string, string> = { clothing: "Clothing", accessories: "Accessories", home: "Home" };
const categoryCopy: Record<string, { title: string; subtitle: string; description: string }> = {
  clothing: { title: "Clothing for", subtitle: "everyday life.", description: "Explore versatile apparel selected for quality, comfort, and everyday wear." },
  accessories: { title: "Accessories for", subtitle: "daily use.", description: "Browse practical accessories selected to complement everyday routines." },
  home: { title: "Homeware for", subtitle: "everyday living.", description: "Explore functional homeware selected for quality, practical use, and timeless design." },
};
export function generateStaticParams() { return Object.keys(categoryNames).map((category) => ({ category })); }

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const name = categoryNames[category];
  const copy = categoryCopy[category];
  if (!name || !copy) notFound();
  const items = products.filter((product) => product.category === name);
  const CategoryIcon = category === "clothing" ? Shirt : category === "accessories" ? BriefcaseBusiness : House;
  return <main className="collection-page">
    <header className="collection-header"><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><nav><Link href="/shop">Shop all</Link><Link className={name === "Clothing" ? "selected" : ""} href="/shop/clothing">Clothing</Link><Link className={name === "Accessories" ? "selected" : ""} href="/shop/accessories">Accessories</Link><Link href="/home">Home</Link><Link href="/contact">Contact</Link></nav><div className="collection-header-actions"><ThemeToggle/><Link className="collection-login" href="/">Sign in <ArrowRight size={15}/></Link></div></header>
    <section className="category-banner"><span className="eyebrow"><CategoryIcon size={16}/><span className="eyebrow-line"/> {name.toUpperCase()} COLLECTION</span><h1>{copy.title}<br/><em>{copy.subtitle}</em></h1><p>{copy.description}</p></section>
    <section className="collection-products"><div className="collection-title"><div><span className="eyebrow"><CategoryIcon size={14}/> {name.toUpperCase()} PRODUCTS</span><h2>Explore the <em>collection.</em></h2></div><span>{items.length} products</span></div><div className="simple-product-grid">{items.map((product) => <Link className="simple-product-card" href={`/products/${product.id}`} key={product.id}><div className="simple-product-image"><img src={product.image} alt={product.name}/><span>View product <ArrowRight size={14}/></span></div><div><h3>{product.name}</h3><p>{product.color} | ${product.price.toFixed(2)}</p><small>{product.description}</small></div></Link>)}</div></section>
    <footer className="collection-footer"><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><Link href="/shop">View all products <ArrowRight size={15}/></Link></footer>
  </main>;
}
