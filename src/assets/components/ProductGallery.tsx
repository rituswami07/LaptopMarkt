import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"


 const API_URL= import.meta.env.VITE_PRODUCTS_API_URL;

const ProductsGallery = () => {
    
    const [products, setProducts] = useState([]);

    useEffect (() => {
        async function fetchProducts() {
            try {
                //  const res = await fetch("http://localhost:3001/products");
                 const res = await fetch(API_URL);
                const prodArr = await res.json();
                setProducts(prodArr);

            } catch (error) {
                console.log(error);
            }
            
        }
        fetchProducts();
    }, []);

    return (
    <div>
        <h1 className="text-3xl text-center my-4">List of All Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 px-8 py-12 gap-1">
            {
                products.length > 0 ?(
                    <>
                    {
                        products.map((p, i) => <ProductCard product={p} key={i} />)
                    }
                    </>
                ) : <h1>No products to Display</h1>
            }
        </div>
    </div>
    )
}

export default ProductsGallery;