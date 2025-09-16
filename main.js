const Devnisbot = require("./app/Devnisbot");
require("dotenv").config();

const token = process.env.TELEGRAM_BOT_TOKEN;
const options = {
  polling: true,
};

const devnisbot = new Devnisbot(token, options);

const main = () => {
  devnisbot.sayHalo();
  devnisbot.follow();
  devnisbot.getSticker();
  devnisbot.getQuotes();
  devnisbot.getNews();
  devnisbot.getQuake();
  devnisbot.help();
};

main();
