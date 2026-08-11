import { useLogin } from "../../context/login-context";
import { userLogin } from "../../api/auth";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const { loginDispatch, email, password } = useLogin();
  const navigate= useNavigate();

  const onFormSubmit = async (e) => {
    e.preventDefault();
    const data = await userLogin(email, password);
    console.log(data);
    loginDispatch({
        type: 'TOKEN',
        payload: {
            token: data
        }
    })
    if(data.access_token){
        navigate('/');
    }
  };

  const onEmailChange = (e) => {
    loginDispatch({
      type: "EMAIL",
      payload: {
        value: e.target.value,
      },
    });
  };

  const onPasswordChange = (e) => {
    loginDispatch({
      type: "PASSWORD",
      payload: {
        value: e.target.value,
      },
    });
  };

  return (
    <form onSubmit={onFormSubmit} className="bg-white shadow-md w-[400px] p-10">
      <h2 className="flex justify-center text-xl">Login</h2>
      <div className="m-4">
        <span className="flex flex-col gap-2 mb-2">Email *</span>
        <input
          className="border-b-2 w-full"
          onChange={onEmailChange}
          type="email"
          required
          placeholder="xyz@gmail.com"
        />
      </div>
      <div className="m-4">
        <span className="flex flex-col gap-2 mb-2">Password *</span>
        <input
          className="border-b-2 w-full"
          onChange={onPasswordChange}
          type="password"
          required
          placeholder="********"
        />
      </div>
      <div className="mx-4">
        <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-900 hover:bg-green-800 text-white py-2.5 font-medium transition">
          Login
        </button>
      </div>
    </form>
  );
};
