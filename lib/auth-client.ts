import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

// no baseURL: it uses the current origin, so it works on localhost and on Vercel
export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: { role: { type: "string" }, phone: { type: "string" }, area: { type: "string" }, bio: { type: "string" } },
    }),
  ],
});
