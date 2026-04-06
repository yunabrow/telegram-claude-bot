const TelegramBot = require("node-telegram-bot-api");
const Anthropic = require("@anthropic-ai/sdk");

const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

const bot = new TelegramBot(TELEGRAM_TOKEN, { polling: true });
const client = new Anthropic({ apiKey: ANTHROPIC_API_KEY });

// Store conversation history per user
const conversations = {};

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  conversations[chatId] = [];
  bot.sendMessage(chatId, "👋 Hi! I'm Claude, your AI assistant. Ask me anything!");
});

bot.onText(/\/clear/, (msg) => {
  const chatId = msg.chat.id;
  conversations[chatId] = [];
  bot.sendMessage(chatId, "🗑️ Conversation cleared! Starting fresh.");
});

bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // Ignore commands
  if (!text || text.startsWith("/")) return;

  // Initialize history if needed
  if (!conversations[chatId]) conversations[chatId] = [];

  // Add user message to history
  conversations[chatId].push({ role: "user", content: text });

  // Show typing indicator
  bot.sendChatAction(chatId, "typing");

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: "You are Claude, a helpful AI assistant. Be concise and conversational since this is a chat interface.",
      messages: conversations[chatId],
    });

    const reply = response.content[0].text;

    // Add assistant reply to history
    conversations[chatId].push({ role: "assistant", content: reply });

    // Keep history manageable (last 20 messages)
    if (conversations[chatId].length > 20) {
      conversations[chatId] = conversations[chatId].slice(-20);
    }

    bot.sendMessage(chatId, reply);
  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, "⚠️ Something went wrong. Please try again.");
  }
});

console.log("🤖 Claude Telegram bot is running...");
