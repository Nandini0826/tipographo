import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/shopContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [currentState, setCurrentState] = useState<'Login' | 'Sign Up'>('Sign Up');
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("ShopContext must be used within a ShopContextProvider");
  }

  const { token, setToken, backendUrl } = context;

  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const onSubmitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
 console.log(name, email, password)
    try {
      const endpoint =
        currentState === 'Sign Up'
          ? `${backendUrl}/api/user/register`
          : `${backendUrl}/api/user/login`;

      const payload =
        currentState === 'Sign Up'
          ? { name, email, password }
          : { email, password };

      const response = await axios.post(endpoint, payload);
      const data = response.data;

      if (data.success) {
        toast.success("Logged in!");
        localStorage.setItem('token', data.token);
        setToken(data.token);
      } else {
        toast.error(data.message || "Something went wrong.");
      }
    } catch (error: any) {
      console.error("Error during auth:", error);
      toast.error(error?.response?.data?.message || 'Something went wrong');
    }
  };

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);

  return (
    <div className="bg-[#061039] text-[#E1F0F5] py-14 min-h-screen">
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col items-center border w-[90%] p-6 sm:max-w-96 m-auto gap-4 bg-[#061039] rounded"
      >
        <div className="inline-flex items-center gap-2 mb-2 mt-10">
          <p className="text-3xl font-semibold">{currentState}</p>
        </div>

        {currentState === 'Sign Up' && (
          <input
            type="text"
            onChange={(e) => setName(e.target.value)}
            value={name}
            className="w-full px-3 py-2 border bg-[#061039] text-[#E1F0F5] rounded"
            placeholder="Name"
            required
          />
        )}

        <input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          className="w-full px-3 py-2 border bg-[#061039] text-[#E1F0F5] rounded"
          placeholder="Email"
          required
        />

        <input
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          className="w-full px-3 py-2 border bg-[#061039] text-[#E1F0F5] rounded"
          placeholder="Password"
          required
        />

        <div className="w-full flex justify-between text-xs mt-[-6px] font-light">
          <p className="cursor-pointer hover:underline">Forgot your Password?</p>
          {currentState === 'Login' ? (
            <p onClick={() => setCurrentState('Sign Up')} className="cursor-pointer hover:underline">
              Create account
            </p>
          ) : (
            <p onClick={() => setCurrentState('Login')} className="cursor-pointer hover:underline">
              Login Here
            </p>
          )}
        </div>

        <button
          type="submit"
          className="bg-[#E1F0F5] text-[#061039] px-6 py-2 mt-2 rounded hover:bg-white font-semibold"
        >
          {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
};

export default Login;
