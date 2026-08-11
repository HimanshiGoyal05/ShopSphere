import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../../context/login-context";

export const Navbar = () => {
  const navigate = useNavigate();
  const [isAccountDropDownOpen, setIsAccountDropDownOpen] = useState();
  const {token, loginDispatch} = useLogin();

  const onLoginClick =()=>{
    if(!token?.access_token){
      navigate('/auth/login');
    }
    else{
      loginDispatch({
        type: 'LOGOUT',
      })
      navigate('/auth/login');
    }
    
  }

  return (
    <>
      <header className="flex bg-green-900 text-slate-50 py-4 px-8">
        <div>
          <h1
            onClick={() => navigate("/")}
            className="text-5xl hover:cursor-pointer"
          >
            Shop it
          </h1>
        </div>
        <nav className="ml-auto flex gap-8 items-center">
          <span
            onClick={() => navigate("/wishlist")}
            className="material-symbols-outlined text-3xl hover:cursor-pointer"
          >
            favorite
          </span>
          <span
            onClick={() => navigate("/cart")}
            className="material-symbols-outlined text-3xl hover:cursor-pointer"
          >
            shopping_cart
          </span>
          <div className="relative">
            <span
              onClick={() => setIsAccountDropDownOpen(!isAccountDropDownOpen)}
              className="material-symbols-outlined text-3xl hover:cursor-pointer"
            >
              account_circle
            </span>
            {isAccountDropDownOpen && (
              <div className="absolute bg-green-400"><button onClick={onLoginClick}>{
                token?.access_token ? "Logout" : "Login"
              }</button></div>
            )}
          </div>
        </nav>
      </header>
    </>
  );
};
