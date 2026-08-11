import { useCart } from "../../context/cart-context";
import { useWishlist } from "../../context/wishlist-context";
import { findProductInCart } from "../../utils/findProductInCart";
import { findProductInWishlist } from "../../utils/findProductInWishlist";
import { useNavigate } from "react-router-dom";

export const ProductCard = ({ product }) => {
  const { cart, cartDispatch } = useCart();
  const { wishlist, wishlistDispatch } = useWishlist();
  const navigate = useNavigate();
  const isProductInCart = findProductInCart(cart, product.id);
  const isProductInWishlist = findProductInWishlist(wishlist, product.id);

  const onCartClick = (product) => {
    !isProductInCart
      ? cartDispatch({
          type: "ADD_TO_CART",
          payload: { product },
        })
      : navigate("/cart");
  };

  const onWishlistClick = (product) => {
    !isProductInWishlist
      ? wishlistDispatch({
          type: "ADD_TO_WISHLIST",
          payload: { product },
        })
      : navigate("/wishlist");
  };

  return (
    <div className="w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {/* Product Image */}
      <div className="h-72 bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-semibold text-gray-800 truncate">
          {product.title}
        </h2>

        <p className="text-xl font-bold text-gray-900 mt-2">
          Rs. {product.price}
        </p>

        {/* Buttons */}
        <div className="mt-5 flex flex-col gap-3">
          <button
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-900 hover:bg-green-800 text-white py-2.5 font-medium transition"
            onClick={() => onWishlistClick(product)}
          >
            <span className="material-symbols-outlined">
              {isProductInWishlist ? "mood_heart" : "favorite"}
            </span>
            {isProductInWishlist ? "Added to Wishlist" : "Add to Wishlist"}
          </button>

          <button
            onClick={() => onCartClick(product)}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-900 hover:bg-green-800 text-white py-2.5 font-medium transition"
          >
            <span className="material-symbols-outlined">
              {isProductInCart ? "shopping_cart_checkout" : "shopping_cart"}
            </span>

            {isProductInCart ? "Go to Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};
