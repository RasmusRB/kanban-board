/** @type {import("prettier").Config} */
export default {
  // Basic formatting options
  semi: true,
  singleQuote: true,
  quoteProps: 'as-needed',
  trailingComma: 'es5',
  tabWidth: 2,
  useTabs: false,
  printWidth: 80,

  // JSX specific options
  jsxSingleQuote: true,
  jsxBracketSameLine: false,

  // Other formatting preferences
  arrowParens: 'avoid',
  endOfLine: 'lf',
  bracketSpacing: true,

  // File type specific overrides
  overrides: [
    {
      files: '*.json',
      options: {
        singleQuote: false,
      },
    },
    {
      files: '*.md',
      options: {
        printWidth: 100,
        proseWrap: 'always',
      },
    },
  ],

  // Tailwind CSS plugin for class sorting
  plugins: ['prettier-plugin-tailwindcss'],
};
