import React from "react";

const GetAccess = () => {
  return (
    <section className="w-full h-screen px-10">
      <div className="bg-[#191921] w-full h-[50vh] flex justify-center rounded-2xl">
        <div className="py-20 flex flex-col gap-10 items-center justify-center">
          <div className="text-5xl font-bold flex flex-col gap-3">
            <h1>Ready to evolve your</h1>
            <h2 className="text-blue-400">talent ecosystem?</h2>
          </div>
          <p className="text-gray-400 text-lg flex flex-col items-center ">
            Join the next generation of talent intelligence. Request early
            <span> access to the Grow platform.</span>
          </p>

          <button className="bg-primary text-white px-6 py-3 rounded-lg">
            Get Early Access
          </button>
        </div>
      </div>
    </section>
  );
};

export default GetAccess;
