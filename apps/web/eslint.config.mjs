import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
  {ignores: ['.next/**', 'next-env.d.ts']},
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      // Browser-only values (storage, media queries) are read after hydration on purpose.
      'react-hooks/set-state-in-effect': 'off',
      'react/no-unescaped-entities': 'off',
    },
  },
];

export default config;
