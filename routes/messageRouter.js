const { Router } = require("express");
const { showMessages } = require("../controllers/messageController");

const messageRouter = Router();

messageRouter.get("/", (req, res) => {
  showMessages(req, res);
})

module.exports = messageRouter;