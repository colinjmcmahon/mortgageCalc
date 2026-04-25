"use client";

import { useMemo, useState } from "react";

export default function Home() {
  const [sellPrice, setSellPrice] = useState("");
  const [mortgageBalance, setMortgageBalance] = useState("");
  const [housePrice, setHousePrice] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [durationYears, setDurationYears] = useState("");
  const [hasValidatedHousePrice, setHasValidatedHousePrice] = useState(false);
  const showHousePriceWarning =
    hasValidatedHousePrice && housePrice !== "" && Number(housePrice) < 100000;
  const monthlyRepayment = useMemo(() => {
    if (
      sellPrice === "" ||
      mortgageBalance === "" ||
      housePrice === "" ||
      interestRate === "" ||
      durationYears === ""
    ) {
      return "";
    }

    const sellPriceValue = Number(sellPrice);
    const mortgageBalanceValue = Number(mortgageBalance);
    const housePriceValue = Number(housePrice);
    const rate = Number(interestRate) / 100 / 12;
    const years = Number(durationYears);

    if (
      !Number.isFinite(sellPriceValue) ||
      !Number.isFinite(mortgageBalanceValue) ||
      !Number.isFinite(housePriceValue) ||
      !Number.isFinite(rate) ||
      !Number.isFinite(years) ||
      years <= 0
    ) {
      return "";
    }

    const equity = sellPriceValue - mortgageBalanceValue;
    const loanAmount = housePriceValue - equity;
    const periods = years * 12;
    const growth = (1 + rate) ** periods;
    const denominator = growth - 1;

    if (!Number.isFinite(loanAmount) || denominator === 0) {
      return "";
    }

    const payment = loanAmount * ((rate * growth) / denominator);
    return Number.isFinite(payment) ? payment.toFixed(2) : "";
  }, [sellPrice, mortgageBalance, housePrice, interestRate, durationYears]);

  const fieldLabelClass =
    "text-xl font-semibold tracking-wide text-zinc-100 md:pt-2";
  const fieldInputClass =
    "w-full rounded-full border border-[#dce1e8] bg-[#f2f4f6] px-6 py-4 text-xl text-[#2c3a4c] outline-none transition focus:border-[#b9c400] focus:ring-2 focus:ring-[#b9c400]/25";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#243b56] px-6 py-12 font-sans">
      <main className="w-full max-w-5xl">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          Mortgage Calculator
        </h1>
        <form className="mt-10 space-y-6">
          <div className="grid gap-3 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-8">
            <label
              htmlFor="sellPrice"
              className={fieldLabelClass}
            >
              If I sell my house for:
            </label>
            <input
              id="sellPrice"
              name="sellPrice"
              type="number"
              step="1"
              value={sellPrice}
              onChange={(event) => setSellPrice(event.target.value)}
              className={fieldInputClass}
            />
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-8">
            <label
              htmlFor="mortgageBalance"
              className={fieldLabelClass}
            >
              And the balance of my mortgage
            </label>
            <input
              id="mortgageBalance"
              name="mortgageBalance"
              type="number"
              step="1"
              value={mortgageBalance}
              onChange={(event) => setMortgageBalance(event.target.value)}
              className={fieldInputClass}
            />
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_1.2fr] md:items-start md:gap-8">
            <label
              htmlFor="housePrice"
              className={fieldLabelClass}
            >
              And the house I want is:
            </label>
            <div className="space-y-2">
              <input
                id="housePrice"
                name="housePrice"
                type="number"
                step="1"
                value={housePrice}
                onChange={(event) => setHousePrice(event.target.value)}
                onBlur={() => setHasValidatedHousePrice(true)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    setHasValidatedHousePrice(true);
                  }
                }}
                className={fieldInputClass}
              />
              {showHousePriceWarning && (
                <p className="text-sm font-medium text-[#f5a2a2]">
                  Ah here, you wouldnt buy a shoe box in Leitrim for that! Try
                  again
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-8">
            <label
              htmlFor="interestRate"
              className={fieldLabelClass}
            >
              And the interest rate is
            </label>
            <input
              id="interestRate"
              name="interestRate"
              type="number"
              step="0.01"
              value={interestRate}
              onChange={(event) => setInterestRate(event.target.value)}
              className={fieldInputClass}
            />
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-8">
            <label
              htmlFor="durationYears"
              className={fieldLabelClass}
            >
              Duration in years
            </label>
            <input
              id="durationYears"
              name="durationYears"
              type="number"
              step="1"
              value={durationYears}
              onChange={(event) => setDurationYears(event.target.value)}
              className={fieldInputClass}
            />
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-8">
            <label
              htmlFor="monthlyRepayment"
              className={`${fieldLabelClass} text-[#e7ff2f]`}
              style={{ color: "#e7ff2f" }}
            >
              The Monthly repayment would be
            </label>
            <input
              id="monthlyRepayment"
              name="monthlyRepayment"
              type="text"
              value={monthlyRepayment}
              readOnly
              className={`${fieldInputClass} cursor-not-allowed border-[#d1de19] bg-[#dbe91a] text-[#1f2f45]`}
              style={{ backgroundColor: "#dbe91a", borderColor: "#d1de19" }}
            />
          </div>
        </form>
        <footer className="mt-10 border-t border-white/20 pt-6 text-center text-sm text-zinc-300">
          (c) AidAll Solutions 2026
        </footer>
      </main>
    </div>
  );
}
