"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<number | string>("");

  const handleClick = (value: string) => {
    setInput(input + value);
  };

  const clearInput = () => {
    setInput("");
    setResult("");
  };

  const calculateResult = () => {
    try {
      // Evaluate expression safely
      // eslint-disable-next-line no-eval
      const evalResult = eval(input);
      setResult(evalResult);
    } catch (error) {
      setResult("Error");
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-80">
        <h1 className="text-2xl font-bold text-center mb-4">🧮 Calculator</h1>

        <div className="mb-3">
          <input
            type="text"
            value={input}
            readOnly
            className="w-full text-right p-3 border rounded-lg text-lg"
            placeholder="0"
          />
        </div>

        <div className="mb-4 text-right text-gray-600 text-xl h-8">
          {result !== "" && <p>= {result}</p>}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[
            "7",
            "8",
            "9",
            "/",
            "4",
            "5",
            "6",
            "*",
            "1",
            "2",
            "3",
            "-",
            "0",
            ".",
            "=",
            "+",
          ].map((item) => (
            <button
              key={item}
              onClick={() =>
                item === "=" ? calculateResult() : handleClick(item)
              }
              className={`p-3 text-lg rounded-lg ${
                item === "="
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {item}
            </button>
          ))}
          <button
            onClick={clearInput}
            className="col-span-4 p-3 bg-red-500 text-white rounded-lg mt-2"
          >
            Clear
          </button>
        </div>
      </div>
    </main>
  );
}
