const TelegramBot = require("node-telegram-bot-api");
const commands = require("../libs/commands");
const { help, invalidCommand } = require("../libs/constans");

class Devnisbot extends TelegramBot {
  constructor(token, options) {
    super(token, options);

    this.on("message", (data) => {
      const isInCommands = Object.values(commands).some((keyword) =>
        keyword.test(data.text)
      );

      if (!isInCommands) {
        this.sendMessage(data.from.id, invalidCommand, {
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "Panduan Pengguna",
                  callback_data: "go_to_help",
                },
              ],
            ],
          },
        });
      }
    });

    this.on("callback_query", (callback) => {
      const callbackName = callback.data;

      if (callbackName == "go_to_help") {
        this.sendMessage(callback.from.id, help);
      }
    });
  }

  getSticker() {
    this.on("sticker", (data) => {
      this.sendMessage(data.from.id, data.sticker.emoji);
    });
  }

  sayHalo() {
    this.onText(commands.sayHello, (data) => {
      this.sendMessage(data.from.id, `halo juga ${data.from.first_name}`);
    });
  }

  follow() {
    this.onText(commands.follow, (data, after) => {
      this.sendMessage(data.from.id, `Followed: ${after[1]}`);
    });
  }

  getQuotes() {
    this.onText(commands.quotes, async (data) => {
      const quotesEndpoint = "https://api.kanye.rest/";

      try {
        const callApi = await fetch(quotesEndpoint);
        const res = await callApi.json();
        this.sendMessage(data.from.id, res.quote);
      } catch (error) {
        console.error(error);
        this.sendMessage(data.from.id, "Maaf silahkan ulangi lagi 🙏");
      }
    });
  }

  getNews() {
    this.onText(commands.news, async (data) => {
      const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia";
      this.sendMessage(data.from.id, "Mohon tunggu...");
      try {
        const callApi = await fetch(newsEndpoint);
        const res = await callApi.json();
        const showNews = 3;

        for (let i = 0; i < showNews; i++) {
          const news = res.posts[i];
          const { title, headline, image } = news;

          const imgRes = await fetch(image);
          const arrayBuffer = await imgRes.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);

          await this.sendPhoto(data.from.id, buffer, {
            caption: `${title}\n\n${headline}`,
          });
        }
      } catch (error) {
        console.error(error);
        this.sendMessage(data.from.id, "Maaf Server Error... 🙏");
      }
    });
  }

  getQuake() {
    this.onText(commands.quake, async (data) => {
      const quakeEndpoint =
        "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json";

      this.sendMessage(data.from.id, "Mohon tunggu...");

      try {
        const callApi = await fetch(quakeEndpoint);
        const res = await callApi.json();
        const { gempa } = res.Infogempa;

        this.sendPhoto(
          data.from.id,
          `https://data.bmkg.go.id/DataMKG/TEWS/${gempa.Shakemap}`,
          {
            caption:
              `[INFO GEMPA] ${gempa.Tanggal} | ${gempa.Jam}\n` +
              `Magnitudo ${gempa.Magnitude} - Kedalaman ${gempa.Kedalaman}\n` +
              `Lokasi: ${gempa.Wilayah} (${gempa.Lintang}, ${gempa.Bujur})\n` +
              `Dirasakan: ${gempa.Dirasakan}\n` +
              `Potensi: ${gempa.Potensi}`,
          }
        );
      } catch (error) {
        console.error(error);
        this.sendMessage(data.from.id, "Maaf silahkan ulangi lagi 🙏");
      }
    });
  }

  help() {
    this.onText(commands.help, (data) => {
      this.sendMessage(data.from.id, help);
    });
  }
}

module.exports = Devnisbot;
