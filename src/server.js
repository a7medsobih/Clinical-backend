// Local Node.js entry point. Vercel imports src/index.js as the Express app.
import app from "./app.js";
import { startReminderJob } from "./controllers/notifications.controller.js";

const port = process.env.PORT || 5001;
app.listen(port, () => console.log(`Clinical API running on http://localhost:${port}`));
startReminderJob();
