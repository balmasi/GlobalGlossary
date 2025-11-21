import { app } from "../server/app";
import { registerRoutes } from "../server/routes";

registerRoutes(app);

export default app;
