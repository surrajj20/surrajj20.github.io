import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  { ignores: ["node_modules/**", ".next/**", "out/**"] },
  ...nextCoreWebVitals,
];

export default eslintConfig;
