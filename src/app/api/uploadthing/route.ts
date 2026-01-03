import { createRouteHandler } from "uploadthing/next";

import { fileRouter } from "./core";

export const runtime = "nodejs"; 

// 🔥 Debug: Log route handler initialization
console.log("🔍 UploadThing Route Handler initialized");

export const { GET, POST } = createRouteHandler({ router: fileRouter });
