import express from "express";

const app = express();
// mental model , this is  lottery app only top 5 users who click the button win the lottery  
app.get("/click-me", (req, res) => {
  // logic 
  // if success
  res.send("Congratulations u have won the lottery , Here's your token ");
});

app.listen(3000, () => {
  console.log("Server starting ...");
});
