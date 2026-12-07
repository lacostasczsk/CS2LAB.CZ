import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const projectDirectory = path.dirname(fileURLToPath(import.meta.url));
const buildDirectory = path.join(projectDirectory, "dist");
const indexFile = path.join(buildDirectory, "index.html");
const port = Number(process.env.PORT) || 8080;

app.use(express.static(buildDirectory));

app.get(/.*/, (request, response, next) => {
  if (!request.accepts("html")) {
    next();
    return;
  }

  response.sendFile(indexFile);
});

app.listen(port, "0.0.0.0", () => {
  console.log(`CS2Lab listening on port ${port}`);
});
