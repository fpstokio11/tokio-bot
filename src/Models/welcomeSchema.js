const { Schema, model } = require("mongoose");

const welcomeSchema = new Schema({
    guildId: { type: String, required: true, unique: true },
    channelId: { type: String, required: true },
    systemOptions: { type: Boolean, default: false },
    welcomeMessage: { type: String, default: "¡Bienvenid@ {user}!" },
    welcomeColor: { type: String, default: "#00ffcc" },
    welcomeImage: { type: String, default: null },
    rulesURL: { type: String, default: null },
    tiktokURL: { type: String, default: null },
});

module.exports = model("WelcomeSystem", welcomeSchema);
