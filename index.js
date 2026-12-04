const express = require("express");
const path = require("path");

// const messages = require("./data");

const app = express();
const messageRouter = require("./routes/messageRouter");

app.use("/", messageRouter);

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// console.log(messages);

// app.get("/", (req, res) => {
//   res.render("index", { messages });
// })

const PORT = 3000;

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server running on port ${PORT}`);
})