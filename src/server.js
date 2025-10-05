import { app } from "./app.js";
import { port } from "../config/config.js";

app.listen(port, () => {
  console.log(`TryLab listening at http://localhost:${port}`);
});
