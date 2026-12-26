// import React from 'react'
// import { useNavigate } from 'react-router-dom'

// const NotFound = ({
//   title = "Page not found",
//   message = "The page you're looking for doesn't exist.",
// }) => {

//     const navigate = useNavigate()

//   return (
//    <div className="min-h-screen flex flex-col items-center justify-center gap-3 text-center p-6">
//       <h1 className="text-2xl font-semibold">{title}</h1>
//       <p className="text-zinc-400">{message}</p>
//       <button onClick={() => navigate(-1)} className="text-red-300 text-md font-bold cursor-pointer underline">Go home</button>
//     </div>
//   )
// }

// e// components/NotFound.jsx
import { Link, useNavigate } from "react-router-dom";

const buttonBase =
  "rounded-md px-7 py-3.5 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300";

export default function NotFound({
  code = "404",
  title = "Page not found",
  message = "The page you're looking for doesn't exist or has been moved.",
}) {
  const navigate = useNavigate();

  return (
    <main className="flex min-h-screen w-full items-center bg-zinc-950 justify-center">
      <div className="max-w-2xl flex flex-col items-center">
        <p className="text-7xl font-semibold tracking-tight text-zinc-600 sm:text-9xl">
          {code}
        </p>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
          {title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-zinc-400">{message}</p>

        <div className="mt-10 flex gap-4 items-center">

          <button
            type="button"
            onClick={() => navigate(-1)}
            className={`${buttonBase} border border-zinc-700 text-zinc-200 hover:bg-zinc-900`}
          >
            Go back
          </button>
        </div>
      </div>
    </main>
  );
}