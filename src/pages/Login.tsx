import "../App.css";
import { Activity, useEffect, useState } from "react";
import cis from "../assets/CIS.png";
import { login } from "../services/apiService";
import type { UserResponse } from "../types/user";
import { UserCtx } from "../contexts/User";
import { useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [successMsg, setSuccessMsg] = useState<string>("");
  const navigate = useNavigate();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const target = event.target;
    if (target.name === "email") {
      setEmail(target.value);
    } else {
      setPassword(target.value);
    }
  };

  // Handle login logic here
  const handleSubmit = async () => {
    const response: UserResponse = await login({ email, password });

    if (response.status === 200) {
      console.log(response.data.token)
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data));
      setSuccessMsg("Logged in successfully!");
      setIsSuccess(true);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setSuccessMsg("");
      // if login success system will create token
      if (isSuccess) {
        navigate("/feed");
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [successMsg]);

  return (
    <div className="mx-auto w-100 *:transition-all *:duration-300">
      <img
        src={cis}
        alt="CIS Logo"
        className="my-4 w-40 h-28 mx-auto hover:scale-110"
      />
      <div className="flex flex-col  mx-auto p-6 border border-gray-300 rounded-md w-full">
        <h1 className="text-2xl">Login</h1>
        {/* email */}
        <InputGroup
          onChange={handleChange}
          label="Email"
          inputType="email"
          placeholder="name@flowbite.com"
          name="email"
        />
        {/* password */}
        <InputGroup
          name="password"
          onChange={handleChange}
          label="Password"
          inputType="password"
          placeholder="********"
        />
        {/* message */}
        <Activity mode={successMsg ? "visible" : "hidden"}>
          <div className="rounded p-2 mb-1 w-full  font-bold text-white bg-[#4db34c] border-gray-200">
            {successMsg}
          </div>
        </Activity>

        {/* Submit */}
        <button
          className="bg-blue-500 hover:scale-105 text-white rounded-xl p-2 w-40 mx-auto mt-1"
          onClick={handleSubmit}
        >
          Login
        </button>
      </div>
    </div>
  );
}

type InputGroupProps = {
  label: string;
  placeholder: string;
  name: string;
  inputType: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

function InputGroup({
  label,
  name,
  placeholder,
  inputType,
  onChange,
}: InputGroupProps) {
  return (
    <div className="flex flex-col items-start my-2">
      <label
        htmlFor="helper-text"
        className="block mb-1 text-md font-medium text-gray-900 ml-1"
      >
        {label}
      </label>
      <input
        onChange={onChange}
        type={inputType}
        name={name}
        id="helper-text"
        aria-describedby="helper-text-explanation"
        className="w-full bg-gray-50 border border-gray-300 text-gray-900  rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        placeholder={placeholder}
      />
    </div>
  );
}
