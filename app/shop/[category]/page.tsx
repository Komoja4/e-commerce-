import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import ThemeToggle from "@/app/components/ThemeToggle";

const categoryNames: Record<string, string> = { clothing: "Clothing", accessories: "Accessories", home: "Home" };
export function generateStaticParams() { return Object.keys(categoryNames).map((category) => ({ category })); }
export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const name = categoryNames[category];
  if (!name) notFound();
  const items = products.filter((product) => product.category === name);
  return <main className="collection-page"><header className="collection-header"><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><nav><Link href="/shop">Shop all</Link><Link className={name === "Clothing" ? "selected" : ""} href="/shop/clothing">Clothing</Link><Link className={name === "Accessories" ? "selected" : ""} href="/shop/accessories">Accessories</Link><Link className={name === "Home" ? "selected" : ""} href="/home">Home</Link><Link href="/contact">Contact</Link></nav><div className="collection-header-actions"><ThemeToggle/><Link className="collection-login" href="/">Sign in <ArrowRight size={15}/></Link></div></header><section className="category-banner"><span className="eyebrow"><span className="eyebrow-line"/> THE GOOD THINGS COLLECTION</span><h1>{name === "Clothing" ? "Clothes for" : name === "Accessories" ? "Little things," : "Home, with"}<br/><em>{name === "Clothing" ? "real life." : name === "Accessories" ? "big joy." : "more feeling."}</em></h1><p>{name === "Clothing" ? "Easy layers and everyday favorites, chosen to be worn on repeat." : name === "Accessories" ? "The finishing touches, useful carryalls, and everyday companions." : "Useful, beautiful pieces that make your everyday space feel a little more like you."}</p></section><section className="collection-products"><div className="collection-title"><div><span className="eyebrow">{name.toUpperCase()} EDIT</span><h2>Find your <em>favorite.</em></h2></div><span>{items.length} pieces</span></div><div className="simple-product-grid">{items.map((product) => <Link className="simple-product-card" href={`/products/${product.id}`} key={product.id}><div className="simple-product-image"><img src={product.image} alt={product.name}/><span>View details <ArrowRight size={14}/></span></div><div><h3>{product.name}</h3><p>{product.color} · ${product.price.toFixed(2)}</p><small>{product.description}</small></div></Link>)}</div></section><footer className="collection-footer"><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><Link href="/shop">Explore the full collection <ArrowRight size={15}/></Link></footer></main>;
}
