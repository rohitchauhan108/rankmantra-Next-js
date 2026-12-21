'use client'

import React from "react";

// React Form
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Newsletter = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data, e) => {
    console.log(data);
    toast.success("You Subscribed our newsletter");
    e.target.reset();
  };

  return (
    <section className="w-full py-12 text-[#7A6960]">
      <div className="mx-auto w-full max-w-7xl px-6">
        <h2 className="text-3xl font-semibold text-center text-zinc-900">
          Join Our Newsletter
        </h2>
        <p className="text-gray-700 text-center mt-7 mb-10 p-3 md:p-0">
          Subscribe to our newsletter and receive the latest news about our
          products and services!
        </p>

        {/* form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full flex flex-col md:flex-row justify-center items-center gap-3"
        >
          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="email@gmail.com"
            className="md:w-1/2 w-11/12 px-6 py-3 rounded-3xl outline-none border border-zinc-300 focus:border-red-600"
          />
          <button className="px-4 py-[10px] bg-red-600 hover:bg-red-800 rounded-3xl text-slate-50 text-lg hover:shadow hover:shadow-orange-500 transition-all duration-300">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
