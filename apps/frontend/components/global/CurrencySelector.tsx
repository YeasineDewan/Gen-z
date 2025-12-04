'use client';

import { useState } from 'react';

const currencies = [
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
  { code: 'JPY', symbol: '¥' },
  { code: 'CAD', symbol: 'C$' },
  { code: 'AUD', symbol: 'A$' },
];

export function CurrencySelector() {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  return (
    <select
      value={selectedCurrency}
      onChange={(e) => setSelectedCurrency(e.target.value)}
      className="text-sm bg-transparent border-none outline-none cursor-pointer"
    >
      {currencies.map((currency) => (
        <option key={currency.code} value={currency.code}>
          {currency.code} {currency.symbol}
        </option>
      ))}
    </select>
  );
}

