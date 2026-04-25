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

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 font-sans dark:bg-black">
      <main className="w-full max-w-3xl rounded-lg bg-white py-16 dark:bg-black">
        <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
          Mortgage Calculator
        </h1>
        <form className="mt-10 space-y-6">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="sellPrice"
              className="text-base font-medium text-zinc-800 dark:text-zinc-200"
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
              className="rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="mortgageBalance"
              className="text-base font-medium text-zinc-800 dark:text-zinc-200"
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
              className="rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="housePrice"
              className="text-base font-medium text-zinc-800 dark:text-zinc-200"
            >
              And the house I want is:
            </label>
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
              className="rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            {showHousePriceWarning && (
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                Ah here, you wouldnt buy a shoe box in Leitrim for that! Try
                again
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="interestRate"
              className="text-base font-medium text-zinc-800 dark:text-zinc-200"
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
              className="rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="durationYears"
              className="text-base font-medium text-zinc-800 dark:text-zinc-200"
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
              className="rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="monthlyRepayment"
              className="text-base font-medium text-zinc-800 dark:text-zinc-200"
            >
              The Monthly repayment would be
            </label>
            <input
              id="monthlyRepayment"
              name="monthlyRepayment"
              type="text"
              value={monthlyRepayment}
              readOnly
              className="cursor-not-allowed rounded-md border border-zinc-300 bg-zinc-100 px-3 py-2 text-zinc-900 outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
          </div>
        </form>
      </main>
    </div>
  );
}
