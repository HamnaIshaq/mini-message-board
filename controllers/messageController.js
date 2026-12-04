const messages = require("../data");

const showMessages = (req, res) => {
  res.render("index", { messages });
}

module.exports = {
  showMessages
}