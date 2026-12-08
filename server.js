import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";

app.get("/", (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});

if (!config.mongoUri) {
  console.error("MONGODB_URI is missing. Add it to the project-root .env file.");
  process.exitCode = 1;
} else {
  mongoose
    .connect(config.mongoUri)
    .then(() => {
      console.log("Connected to the database!");
      app.listen(config.port, (err) => {
        if (err) {
          console.error("Could not start the server:", err.message);
          process.exitCode = 1;
          return;
        }
        console.info("Server started on port %s.", config.port);
      });
    })
    .catch((error) => {
      console.error(
        "Unable to connect to MongoDB. Check the Atlas URI, database user, and IP access list.",
        error.name,
      );
      process.exitCode = 1;
    });
}
