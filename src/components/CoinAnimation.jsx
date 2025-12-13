import React, { useEffect, useState } from "react";
import { FaCoins } from "react-icons/fa";

function CoinAnimation({ animation, onComplete }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (animation) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        if (onComplete) onComplete();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [animation, onComplete]);

  if (!animation || !visible) return null;

  return (
    <div className="fixed top-20 right-6 z-50 animate-bounce">
      <div
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-bold shadow-lg ${
          animation.type === "earn"
            ? "bg-green-500 text-white"
            : "bg-red-500 text-white"
        }`}
      >
        <FaCoins />
        <span>
          {animation.type === "earn" ? "+" : "-"}
          {animation.amount} coins
        </span>
      </div>
    </div>
  );
}

export default CoinAnimation;
