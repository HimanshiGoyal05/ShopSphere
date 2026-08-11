import { Navbar } from "../../components/Navbar";
import { ProductCard } from "../../components/ProductCard";
import { getAllProducts } from "../../api/getAllProducts";
import { useEffect, useState } from "react";
import { useCart } from "../../context/cart-context";
import { getAllCategories } from "../../api/getAllCategories";
import { getProductsByCategory } from "../../utils/getProductsByCategory";

export const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory]=useState("All");
  const { cart } = useCart();

  const onCategoryClick=(category)=>{
    setSelectedCategory(category)
  }

  const filterByCategories= getProductsByCategory(products, selectedCategory); 

  console.log({ cart });

  useEffect(() => {
    (async () => {
      const products = await getAllProducts();
      const categories = await getAllCategories();
      const updatedCategories= [{id:'1a', name:'All'}, ...categories]
      setProducts(products);
      setCategories(updatedCategories);
    })();
  }, []);

  return (
    <>
      <Navbar />
      <main className="pt-8">
        <div className="flex gap-4 justify-center mb-4">
          {
            categories?.length && categories.slice(0, 6).map((category)=> <div className="font-semibold rounded-full bg-green-400 p-1 hover:cursor-pointer"
            onClick={()=>{onCategoryClick(category.name)}}
            >{category.name}</div>)
          }
        </div>
        <div className="flex flex-wrap gap-8 justify-center">
          {filterByCategories?.length > 0 &&
            filterByCategories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </main>
    </>
  );
};
