import { useCart } from "../../context/cart-context";
import { useWishlist } from "../../context/wishlist-context";
import { findProductInCart } from "../../utils/findProductInCart";
import { findProductInWishlist } from "../../utils/findProductInWishlist";
import { useNavigate } from "react-router-dom";

export const HorizontalProductCard = ({ product, page }) => {
  const { cart, cartDispatch } = useCart();
  const { wishlist, wishlistDispatch } = useWishlist();
  const navigate = useNavigate();
  const isProductInCart = findProductInCart(cart, product.id);
  const isProductInWishlist = findProductInWishlist(wishlist, product.id);

  const onWishlistClick = (product) => {
    !isProductInWishlist
      ? wishlistDispatch({
          type: "ADD_TO_WISHLIST",
          payload: { product },
        })
      : navigate("/wishlist");
  };

  const onCartClick = (product) => {
    !isProductInCart
      ? cartDispatch({
          type: "ADD_TO_CART",
          payload: { product },
        })
      : navigate("/cart");
  };

  const onRemoveCartClick=(product)=>{
    cartDispatch({
      type: "REMOVE_FROM_CART",
      payload: {id: product.id},
    })
  }

  const onRemoveWishlistClick=(product)=>{
    wishlistDispatch({
      type: "REMOVE_FROM_WISHLIST",
      payload: {id: product.id},
    })
  }

  return (
    <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 m-2 items-center">
      {/* Product Image */}
      <div className="relative w-full md:w-64 h-64">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover pl-2 rounded-xl"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-col justify-between flex-1 p-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            {product.title}
          </h2>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">
              Rs. {product.price}
            </span>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mt-6">
            <span className="font-medium text-gray-700">Quantity:</span>

            <div className="flex items-center border rounded-lg">
              <button className="px-3 py-2 hover:bg-gray-100">-</button>

              <span className="px-4 font-medium">1</span>

              <button className="px-3 py-2 hover:bg-gray-100">+</button>
            </div>
          </div>
        </div>
        {/* Buttons */}
        {page === "cart" ? (
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button 
            onClick={()=>onRemoveCartClick(product)}
            className="flex-1 flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-medium transition">
              <span className="material-symbols-outlined">
                remove_shopping_cart
              </span>
              Remove From Cart
            </button>

            <button
              className="flex-1 flex items-center justify-center border border-orange-500 text-orange-500 hover:bg-orange-50 py-2 rounded-lg font-medium transition"
              onClick={() => onWishlistClick(product)}
            >
              <span className="material-symbols-outlined">
                {isProductInWishlist ? "mood_heart" : "favorite"}
              </span>
              {isProductInWishlist ? "Added to Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={() => onCartClick(product)}
              className="flex-1 flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition"
            >
              <span className="material-symbols-outlined">
                {isProductInCart ? "shopping_cart_checkout" : "shopping_cart"}
              </span>
              {isProductInCart ? "Go to Cart" : "Add to Cart"}
            </button>

            <button
              onClick={()=>onRemoveWishlistClick(product)}
              className="flex-1 flex items-center justify-center border border-orange-500 text-orange-500 hover:bg-orange-50 px-2 rounded-lg font-medium transition"
              onClick={() => onRemoveWishlistClick(product)}
            >
              <span className="material-symbols-outlined">heart_minus</span>
              Remove from wishlist
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
