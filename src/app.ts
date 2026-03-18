import express from "express";
import swaggerUi from "swagger-ui-express";

import swaggerJSDocSpec from "./config/swagger-jsdoc";
import swaggerYamlSpec from "./config/swagger-yaml";
import itemRoutes from "./routes/item.route";

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/items", itemRoutes);
app.use("/api-docs/jsdoc", swaggerUi.serveFiles(swaggerJSDocSpec), swaggerUi.setup(swaggerJSDocSpec));
app.use("/api-docs/yaml", swaggerUi.serveFiles(swaggerYamlSpec), swaggerUi.setup(swaggerYamlSpec));

app.get("/", (_req, res) => {
  res.send("API is running...");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
