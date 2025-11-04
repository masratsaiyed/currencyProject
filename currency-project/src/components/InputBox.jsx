import { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  return (
    <div className={`bg-white/60 p-3 rounded-lg text-sm flex ${className}`}>
      {/* Amount Input */}
      <div className="w-1/2">
        <label htmlFor={amountInputId} className="text-gray-600 mb-1 inline-block">
          {label}
        </label>
        <input
          id={amountInputId}
          type="number"
          className="w-full bg-transparent outline-none py-1.5"
          disabled={amountDisable}
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
        />
      </div>

      {/* Currency Dropdown */}
      <div className="w-1/2 flex flex-col items-end justify-end">
        <p className="text-gray-600 mb-1">Currency</p>
        <select
          className="rounded-lg bg-gray-100 px-1 py-1 outline-none cursor-pointer"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export { InputBox };