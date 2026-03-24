import { Bot } from "grammy";
import Anthropic from "@anthropic-ai/sdk";

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

bot.on("message:text", async (ctx) => {
  try {
    const res = await client.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 200,
      messages: [
        {
          role: "user",
          content: ctx.message.text,
        },
      ],
    });

    const reply = res.content[0].text;

    await ctx.reply(reply);
  } catch (e) {
    console.error(e);
    await ctx.reply("Lỗi AI ❌");
  }
});

bot.start();