export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  color: string;
  image: string;
  description: string;
};

export const products: Product[] = [
  { id: 1, name: "The Everyday Tote", category: "Accessories", price: 68, oldPrice: 85, rating: 4.9, reviews: 128, badge: "Bestseller", color: "Cocoa", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85", description: "A versatile carryall in durable cotton canvas. The spacious main compartment, interior pocket, and comfortable shoulder straps keep daily essentials organized and close at hand." },
  { id: 2, name: "Linen Weekend Shirt", category: "Clothing", price: 92, rating: 4.8, reviews: 86, badge: "New arrival", color: "Oat", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85", description: "A breathable linen shirt with a relaxed fit and versatile styling. Wear it tucked in for a refined look or open over a lightweight layer." },
  { id: 3, name: "Sculpted Ceramic Vase", category: "Home", price: 54, oldPrice: 68, rating: 4.9, reviews: 64, color: "Terracotta", image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85", description: "A stoneware vase featuring a sculptural silhouette and warm terracotta finish. Display it on its own or arrange with fresh stems to add a considered accent to a room." },
  { id: 4, name: "Sunday Market Basket", category: "Accessories", price: 48, rating: 4.7, reviews: 92, color: "Natural", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85", description: "A spacious woven basket designed for shopping, travel, and everyday use. Its natural finish and generous capacity make it a practical, versatile carryall." },
  { id: 5, name: "Soft Knit Pullover", category: "Clothing", price: 118, rating: 4.9, reviews: 51, badge: "Limited stock", color: "Cream", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85", description: "A soft cotton-blend pullover with a relaxed fit, ribbed neckline, and comfortable weight for year-round layering." },
  { id: 6, name: "Ripple Glass Set", category: "Home", price: 38, rating: 4.8, reviews: 73, color: "Clear", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85", description: "A set of four clear tumblers with a subtle rippled finish. Designed for a comfortable grip and suitable for everyday drinks." },
  { id: 7, name: "City Walk Loafer", category: "Accessories", price: 110, oldPrice: 138, rating: 4.8, reviews: 109, badge: "20% off", color: "Espresso", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85", description: "A refined loafer with a cushioned footbed and flexible sole. Its versatile profile pairs easily with workwear and casual outfits." },
  { id: 8, name: "Sunday Table Cloth", category: "Home", price: 72, rating: 4.6, reviews: 38, color: "Sage", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85", description: "A generously sized tablecloth in washed cotton, with a soft drape and muted sage finish. An understated foundation for everyday meals and special gatherings." },
  { id: 9, name: "Everyday Ceramic Bowl", category: "Home", price: 32, rating: 4.8, reviews: 44, color: "Sand", image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=85", description: "A versatile stoneware bowl with a hand-glazed finish. The durable form is suitable for breakfast, snacks, and daily serving." },
  { id: 10, name: "Soft Structure Cap", category: "Accessories", price: 34, rating: 4.7, reviews: 29, color: "Olive", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85", description: "A washed cotton cap with a low-profile shape and adjustable back strap. A practical accessory for everyday wear and outdoor use." },
  { id: 11, name: "Classic Cotton Tee", category: "Clothing", price: 42, rating: 4.8, reviews: 103, color: "White", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85", description: "A substantial cotton T-shirt with a classic crew neck and straight fit. Designed as a dependable standalone piece or an easy layering essential." },
  { id: 12, name: "Little Catchall Tray", category: "Home", price: 26, rating: 4.9, reviews: 58, color: "Ivory", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85", description: "A compact ceramic tray for keys, jewelry, and other small essentials. Finished with a smooth glaze for a clean, considered look." },
];
