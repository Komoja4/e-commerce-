import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, PackageCheck, RefreshCw, Star } from "lucide-react";
import { products } from "@/lib/products";
import AddToBag from "@/app/components/AddToBag";
import ThemeToggle from "@/app/components/ThemeToggle";

export function generateStaticParams() { return products.map((product) => ({ id: String(product.id) })); }

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));
  if (!product) notFound();
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  const categoryUrl = product.category === "Home" ? "/home" : `/shop/${product.category.toLowerCase()}`;

  return <main className="detail-page">
    <header className="collection-header"><Link className="wordmark" href="/home">good<span>things</span><i>®</i></Link><nav><Link href="/shop">Shop all</Link><Link href="/shop/clothing">Clothing</Link><Link href="/shop/accessories">Accessories</Link><Link href="/home">Home</Link><Link href="/contact">Contact</Link></nav><div className="collection-header-actions"><ThemeToggle/><Link className="collection-login" href="/">Sign in <ArrowRight size={15}/></Link></div></header>
    <div className="detail-breadcrumb"><Link href="/shop">Shop</Link><span>/</span><Link href={categoryUrl}>{product.category}</Link><span>/</span><span>{product.name}</span></div>
    <section className="product-detail"><div className="detail-image"><img src={product.image} alt={product.name}/>{product.badge && <span className="product-badge">{product.badge}</span>}</div><div className="detail-info"><span className="eyebrow"><span className="eyebrow-line"/> {product.category.toUpperCase()} | {product.color.toUpperCase()}</span><h1>{product.name}</h1><div className="detail-rating"><Star size={13} fill="currentColor"/> {product.rating} <small>({product.reviews} customer ratings)</small></div><div className="detail-price">{product.oldPrice && <del>${product.oldPrice.toFixed(2)}</del>} ${product.price.toFixed(2)}</div><p className="detail-description">{product.description}</p><AddToBag product={product}/><div className="detail-perks"><p><PackageCheck size={17}/> Complimentary shipping on orders over $100</p><p><RefreshCw size={16}/> Returns accepted within 30 days</p><p><Check size={16}/> Selected for quality and function</p></div><div className="detail-specs"><details open><summary>Product details</summary><p>{product.description} Designed for practical everyday use.</p></details><details><summary>Shipping and returns</summary><p>Orders ship in 2-4 business days. Returns are accepted within 30 days in original condition.</p></details></div></div></section>
    {related.length > 0 && <section className="related-products"><div className="collection-title"><div><span className="eyebrow">RELATED PRODUCTS</span><h2>More from this <em>category.</em></h2></div><Link href={categoryUrl}>View category <ArrowRight size={15}/></Link></div><div className="related-grid">{related.map((item) => <Link href={`/products/${item.id}`} key={item.id}><img src={item.image} alt={item.name}/><span>{item.name}</span><small>${item.price.toFixed(2)}</small></Link>)}</div><Link className="back-to-shop" href="/shop"><ArrowLeft size={15}/> Back to all products</Link></section>}
  </main>;
}
