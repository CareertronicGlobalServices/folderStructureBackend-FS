const express = require("express");
const app = express();
const PORT = 3000;
const url = "mongodb://127.0.0.1:27017/testDB";
const userRouter = require("./routes/user");
const { connectMongoDB } = require("./connection/connection");
const { logReqRes } = require("./middlewares");

// form data
app.use(express.urlencoded({ extended: false }));

//connecting node and mongoose
connectMongoDB(url)
  .then(() => {
    console.log("Server established");
  })
  .catch((err) => {
    console.log(err);
  });

app.use(logReqRes("log.txt"));
app.use("/api/users", userRouter);

app.listen(PORT, () => {
  console.log("Server established");
});
