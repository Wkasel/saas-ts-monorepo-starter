import { admin } from "./admin";
import { docs } from "./docs";
import { marketing } from "./marketing";
import { platform } from "./platform";
import { storage } from "./storage";

// Deploy shared infrastructure first
const { bucket } = await storage();

// Deploy applications
await platform();
await admin();
await marketing();
await docs();

export { bucket };