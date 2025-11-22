import { app } from "../server/app.js";
import { registerRoutes } from "../server/routes.js";

registerRoutes(app);

export default app;
