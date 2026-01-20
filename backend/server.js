import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js";

app.listen(process.env.PORT, () => {
  console.log(`Backend running on http://localhost:${process.env.PORT}`);
});
