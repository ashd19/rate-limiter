"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
// mental model , this is  lottery app only top 5 users who click the button win the lottery  
app.get("/click-me", (req, res) => {
    // logic 
    // if success
    res.send("Congratulations u have won the lottery , Here's your token ");
});
app.listen(3000, () => {
    console.log("Server starting ...");
});
//# sourceMappingURL=main.js.map