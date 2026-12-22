// Vercel only finds functions in api/ at the project root. The code is in orin/.
export const config = {
  runtime: "edge",
};

export { default } from "../orin/api/apply";
