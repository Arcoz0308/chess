import antfu from "@antfu/eslint-config";

export default antfu({
  react: true,
  stylistic: {
    quotes: "double",
    semi: true,
  },
}, {
  rules: {
    "no-console": "off",
  },
});
