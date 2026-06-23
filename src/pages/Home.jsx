import {getProducts} from "../data/products";
import ProductCard from "../components/ProductCard";
export default function Home() {
    const products = getProducts();
    return <div className="page">
            
                <div className="home-hero">
                <h1 className="home-title">Welcome to ShopBuy</h1>
                <p className="home-subtitle">Discover Amazing products at a cheap price</p>
         </div>
         <div className="container">
            <h2 className="page-title">Our Porducts</h2>
            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard product={product} key={product.id} />
                ))}
            </div>
         </div>
    </div>
}
