import { useState } from "react";
import { Header } from "../components/Header";
import { StarBackground } from "../components/StrarBackground";
import { ThemeToggle } from "../components/ThemeToggle";

const BettingGame = () => {
  const [betNumber, setBetNumber] = useState("");
  const [betAmount, setBetAmount] = useState("");
  const [frozenBet, setFrozenBet] = useState(null);
  const [frozenAmount, setFrozenAmount] = useState(null);
  const [randomNum, setRandomNum] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  // Freeze the bet
  const freezeBet = () => {
    if (!betNumber || betNumber < 1 || betNumber > 100) {
      setResult("⚠️ Please enter a valid betting number (1–100).");
      return;
    }
    if (!betAmount || betAmount <= 0) {
      setResult("⚠️ Please enter a valid betting amount.");
      return;
    }
    setFrozenBet(parseInt(betNumber));
    setFrozenAmount(parseInt(betAmount));
    setResult(`✅ Bet locked on number: ${betNumber} with amount: ₹${betAmount}`);
    setRandomNum(null);
  };

  // Generate random number with suspense
  const generateAndCompare = () => {
    if (!frozenBet || !frozenAmount) {
      setResult("⚠️ Please place your bet first!");
      return;
    }

    setLoading(true);
    setResult("🎲 Rolling the numbers... please wait!");
    setRandomNum(null);

    // suspense 3-5 seconds before showing result
    setTimeout(() => {
      const generatedNum = Math.floor(Math.random() * 100) + 1;
      setRandomNum(generatedNum);

      if (frozenBet === generatedNum) {
        const reward = frozenAmount * 100;
        setResult(`🎉 JACKPOT! Your number ${frozenBet} matched! You won ₹${reward}`);
      } else {
        setResult(
          `❌ Bad luck! Random number was ${generatedNum}, your bet was ${frozenBet}.`
        );
      }

      setLoading(false);
    }, Math.floor(Math.random() * 3000) + 3000); // suspense between 3–6s
  };

  const resetGame = () => {
    setBetNumber("");
    setBetAmount("");
    setFrozenBet(null);
    setFrozenAmount(null);
    setRandomNum(null);
    setResult("");
    setLoading(false);
  };

  return (
    <>
    
    <StarBackground />    
    <ThemeToggle />



    <div className="p-6 flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-4">💰 Lucky Bet Game 🎲</h2>

      {/* Input form */}
      {!frozenBet && (
        <div className="flex flex-col gap-3 mb-4">
          <input
            type="number"
            min="1"
            max="100"
            value={betNumber}
            onChange={(e) => setBetNumber(e.target.value)}
            className="border rounded px-3 py-2 w-60 text-center"
            placeholder="Enter betting number (1–100)"
          />
          <input
            type="number"
            min="1"
            value={betAmount}
            onChange={(e) => setBetAmount(e.target.value)}
            className="border rounded px-3 py-2 w-60 text-center"
            placeholder="Enter betting amount"
          />
          <button
            onClick={freezeBet}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Freeze Bet
          </button>
        </div>
      )}

      {/* Show frozen bet */}
      {frozenBet && (
        <p className="mt-20 text-3xl font-medium mb-3">
          🎯 Your bet: <span className="font-bold">{frozenBet}</span> | 💵 Amount:{" "}
          <span className="font-bold">₹{frozenAmount}</span>
        </p>
      )}

      {/* Generate number */}
      {frozenBet && (
        <button
          onClick={generateAndCompare}
          disabled={loading}
          className={`mt-10 px-4 py-2 text-white rounded mb-3 ${
            loading ? "bg-gray-500 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Rolling..." : "Get Me Luck"}
        </button>
      )}

      {/* Show suspense animation */}
      {loading && (
        <div className="animate-bounce text-xl font-bold text-yellow-600 mt-3">
          🎲 Spinning the wheel...
        </div>
      )}

      {/* Result */}
      {result && !loading && (
        <p className="mt-20 text-4xl font-semibold border border-red-600 rounded-2xl p-5">{result}</p>
      )}

      {/* Reset */}
      {frozenBet && !loading && (
        <button
          onClick={resetGame}
          className="mt-40 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Reset Game
        </button>
      )}
    </div>
    </>
  );
};

export default BettingGame;
