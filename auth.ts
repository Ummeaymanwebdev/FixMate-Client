import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

// one shared Mongo connection (survives hot reload)
const g = globalThis as any;
const client: MongoClient = g._fixmateMongo || (g._fixmateMongo = new MongoClient(process.env.MONGODB_URI!));
// same database as the Express API, so the server can read users + roles
const db = client.db(process.env.DB_NAME || "fixmate");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  // add your production client domain here
  trustedOrigins: [process.env.BETTER_AUTH_URL || "http://localhost:3000", "http://localhost:3000"],
  emailAndPassword: { enabled: true, minPasswordLength: 6, autoSignIn: true },
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "customer", input: true },
      phone: { type: "string", required: false },
      area: { type: "string", required: false },
      bio: { type: "string", required: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // server-side check: public sign-up can only be customer or technician, never admin
        before: async (user: any) => ({
          data: { ...user, role: ["customer", "technician"].includes(user.role) ? user.role : "customer" },
        }),
      },
      update: {
        // a user can never change their own role through BetterAuth
        before: async (data: any) => {
          const { role, ...rest } = data;
          return { data: rest };
        },
      },
    },
  },
});
