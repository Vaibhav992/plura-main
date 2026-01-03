import { createUploadthing, type FileRouter as UploadthingFileRouter } from "uploadthing/next";
import { auth } from "@clerk/nextjs";

// 🔥 Debug: Check if environment variables are loaded
console.log("🔍 UploadThing Debug:");
console.log("UPLOADTHING_TOKEN:", process.env.UPLOADTHING_TOKEN ? "✅ Found" : "❌ Missing");
console.log("UPLOADTHING_SECRET:", process.env.UPLOADTHING_SECRET ? "✅ Found (legacy)" : "❌ Missing");
console.log("UPLOADTHING_APP_ID:", process.env.UPLOADTHING_APP_ID ? "✅ Found (legacy)" : "❌ Missing");

// 🔥 UploadThing v7 primarily uses UPLOADTHING_TOKEN
// If TOKEN is missing, fall back to SECRET + APP_ID for backward compatibility
if (!process.env.UPLOADTHING_TOKEN && (!process.env.UPLOADTHING_SECRET || !process.env.UPLOADTHING_APP_ID)) {
  console.error("❌ UploadThing configuration missing! Need either UPLOADTHING_TOKEN or UPLOADTHING_SECRET + UPLOADTHING_APP_ID");
}

// 🔥 Create UploadThing instance
// UploadThing v7 automatically uses UPLOADTHING_TOKEN if available, otherwise falls back to SECRET + APP_ID
const f = createUploadthing();

// 🔥 Additional debug: Log which auth method will be used
if (process.env.UPLOADTHING_TOKEN) {
  console.log("🔍 Using UPLOADTHING_TOKEN (v7 format)");
  console.log("🔍 Token (first 30 chars):", process.env.UPLOADTHING_TOKEN.substring(0, 30) + "...");
} else if (process.env.UPLOADTHING_SECRET && process.env.UPLOADTHING_APP_ID) {
  console.log("🔍 Using UPLOADTHING_SECRET + UPLOADTHING_APP_ID (legacy format)");
  console.log("🔍 Secret (first 10 chars):", process.env.UPLOADTHING_SECRET.substring(0, 10) + "...");
  console.log("🔍 App ID:", process.env.UPLOADTHING_APP_ID);
} else {
  console.error("❌ No valid UploadThing configuration found!");
}

const authenticateUser = () => {
  const user = auth();

  if (!user) throw new Error("Unauthorized");

  // accessible in onUploadComplete as `metadata`
  return user;
};

// FileRouter for your app, can contain multiple FileRoutes
export const fileRouter = {
  subAccountLogo: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(authenticateUser)
    .onUploadComplete(() => {}),
  avatar: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(authenticateUser)
    .onUploadComplete(() => {}),
  agencyLogo: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(authenticateUser)
    .onUploadComplete(() => {}),
  media: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(authenticateUser)
    .onUploadComplete(() => {}),
} satisfies UploadthingFileRouter;

export type FileRouter = typeof fileRouter;
