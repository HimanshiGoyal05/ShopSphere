import { HorizontalProductCard } from "../../components/HorizontalProductCard";
import { Navbar } from "../../components/Navbar";
import { useWishlist } from "../../context/wishlist-context";
import { useNavigate } from "react-router-dom";

export const Wishlist = () => {
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center pt-6">
        {wishlist?.length > 0 ? (
          <>
            <h2 className="text-3xl">My Wishlist</h2>
            <div className="flex flex-col gap-4 pt-4">
              {wishlist?.length > 0 &&
                wishlist.map((product) => (
                  <HorizontalProductCard
                    key={product.id}
                    product={product}
                    page="wishlist"
                  />
                ))}
            </div>
          </>
        ) : (
          <div>
            <h2 className="text-3xl">Wishlist is empty!!</h2>
            <p
              className="text-[rgb(20 83 45)] underline hover:cursor-pointer"
              onClick={() => navigate("/")}
            >
              Click here to add items to wishlist
            </p>
          </div>
        )}
      </main>
    </>
  );
};
