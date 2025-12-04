'use client';

import { useState } from 'react';

const countries = [
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' },
  { code: 'JP', name: 'Japan' },
];

export function CountrySelector() {
  const [selectedCountry, setSelectedCountry] = useState('US');

  return (
    <select
      value={selectedCountry}
      onChange={(e) => setSelectedCountry(e.target.value)}
      className="text-sm bg-transparent border-none outline-none cursor-pointer"
    >
      {countries.map((country) => (
        <option key={country.code} value={country.code}>
          {country.code}
        </option>
      ))}
    </select>
  );
}

