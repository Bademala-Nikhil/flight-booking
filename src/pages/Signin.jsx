
import { useState } from "react";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineArrowBack } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Signin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [check1, setCheck1] = useState(false);
  const [check2, setCheck2] = useState(false);

  const submitInputs = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.warning("Please fill all fields");
      return;
    }

    toast.success("Account created successfully ✨");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E0F2FE] via-white to-[#DBEAFE] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[520px] bg-white rounded-3xl shadow-2xl p-8 relative"
      >
        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-5 left-5 p-2 rounded-full hover:bg-[#F1F5F9]"
        >
          <MdOutlineArrowBack className="text-2xl text-[#475569]" />
        </button>

        {/* TITLE */}
        <div className="mt-8">
          <h1 className="text-3xl font-bold text-[#0F172A]">
            Create your account
          </h1>

          <p className="text-[#64748B] mt-2">
            Sign up and unlock premium flight booking features.
          </p>
        </div>

        {/* FORM */}
        <form className="flex flex-col gap-4 mt-8">
          <input
            type="email"
            placeholder="Email address"
            className="border border-[#CBD5E1] rounded-xl px-4 py-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="border border-[#CBD5E1] rounded-xl px-4 py-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label className="flex gap-2 text-sm text-[#64748B]">
            <input
              type="checkbox"
              checked={check1}
              onChange={(e) => setCheck1(e.target.checked)}
            />
            Agree to terms & conditions
          </label>

          <label className="flex gap-2 text-sm text-[#64748B]">
            <input
              type="checkbox"
              checked={check2}
              onChange={(e) => setCheck2(e.target.checked)}
            />
            Receive latest flight deals
          </label>

          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={submitInputs}
            className="bg-[#2563EB] text-white py-3 rounded-xl"
          >
            Create Account
          </motion.button>
        </form>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 border-t" />
          <span>or</span>
          <div className="flex-1 border-t" />
        </div>

        {/* GOOGLE */}
        <button className="w-full border rounded-xl py-3 flex justify-center gap-3">
          <FcGoogle />
          Continue with Google
        </button>
      </motion.div>
    </div>
  );
}

