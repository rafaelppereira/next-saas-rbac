/** @typedef { import('prettier').Config } PrettierConfig */

/** @type { PrettierConfig } */
const config = {
  plugins: ['prettier-plugin-tailwindcss'],
  semi: false,
  tabWidth: 2,
  useTabs: false,
  printWidth: 80,
  endOfLine: 'auto',
  singleQuote: true,
  trailingComma: 'es5',
  bracketSpacing: true,
  jsxSingleQuote: false,
  arrowParens: 'always',
  bracketSameLine: false,
  quoteProps: 'as-needed',
}

export default config