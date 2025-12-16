require("dotenv").config({
  path: "./.env",
});
const app = require("./app");
const { connectDatabase } = require("./db/database");
const port = process.env.PORT || 3000;

connectDatabase();

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
