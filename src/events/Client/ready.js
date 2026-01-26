const { Client, Events } = require("discord.js");
const config = require("../../config.json");
const connectDB = require("../../Database/connect");

module.exports = {
    name: Events.ClientReady,
    once: true, // solo se ejecuta una vez al iniciar
    /**
     * @param {Client} client
     */
    async execute(client) {
        console.log(`🤖 Iniciando ${client.user.username}...`);

        // Conectar a MongoDB
        await connectDB(config.databaseURL);

        console.log(`✅ ${client.user.username} está online.`);
    },
};
