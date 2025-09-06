"use client";
import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";

const API = process.env.NEXT_PUBLIC_API_URL;

const Register = () => {
  const router = useRouter();
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/api/auth/register`, formData, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
      }, 1000);
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <div className="flex items-center justify-center gap-[50px] bg-black min-h-screen">
      <div className="w-full max-w-[550px]">
        <img
          src="/instagram.svg"
          alt="Instagram"
          className="mx-auto mb-6 w-[200px]"
        />
        <p className="text-[28px] text-white text-center mb-10">
          Connect with friends and the world around you on Instagram.
        </p>
      </div>
      <div className="flex-1 border border-gray-700 w-[396px] shadow-lg rounded-lg p-5 bg-black">
        {success ? (
          <>
            <div className="text-center py-[10px] bg-green-600 rounded-lg my-[20px] text-white">
              Registered successfully
            </div>
          </>
        ) : (
          ""
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-[20px]">
          <input
            type="text"
            placeholder="Username"
            name="username"
            value={formData.username}
            onChange={onChange}
            className="border border-gray-700 w-full h-[50px] rounded-md px-[16px] py-[14px] placeholder:text-[16px] focus:outline-none bg-black text-white"
            required
          />
          <input
            type="text"
            placeholder="Firstname"
            name="firstname"
            value={formData.firstname}
            onChange={onChange}
            className="border border-gray-700 w-full h-[50px] rounded-md px-[16px] py-[14px] placeholder:text-[16px] focus:outline-none bg-black text-white"
            required
          />
          <input
            type="text"
            placeholder="Lastname"
            name="lastname"
            value={formData.lastname}
            onChange={onChange}
            className="border border-gray-700 w-full h-[50px] rounded-md px-[16px] py-[14px] placeholder:text-[16px] focus:outline-none bg-black text-white"
            required
          />
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={onChange}
            className="border border-gray-700 w-full h-[50px] rounded-md px-[16px] py-[14px] placeholder:text-[16px] focus:outline-none bg-black text-white"
            required
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={onChange}
            className="border border-gray-700 w-full h-[50px] rounded-md px-[16px] py-[14px] placeholder:text-[16px] focus:outline-none bg-black text-white"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-center rounded-md h-[50px] text-white font-bold text-[20px]"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
