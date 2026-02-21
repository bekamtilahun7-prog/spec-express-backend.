const express = require("express");
const app = express();
const port = 3000;

const usersRouter = require("./routes/users.routes");
const errorHandler = require("./middlewares/error.middleware"); // ← change to './middleware/error.middleware' if your folder is singular "middleware"

app.use(express.json()); // Important: parses JSON bodies

app.use("/users", usersRouter);

app.use(errorHandler); // Must be after routes

app.listen(port, () => {
  console.log(`Server running → http://localhost:${port}`);
});
