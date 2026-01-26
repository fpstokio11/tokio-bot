require('dotenv').config(); // 👈 CARGA VARIABLES DE ENTORNO

const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const { cargarEvents } = require('./Handlers/EventHandler');
const { cargarCommands } = require('./Handlers/commandHandler');
const connectDB = require('./Database/connect');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
    ],
    partials: [
        Partials.Message,
        Partials.Channel,
        Partials.Reaction,
    ],
});

client.setMaxListeners(0);
client.commands = new Collection();

(async () => {
    try {
        // 🔹 Conectar a MongoDB usando variable de entorno
        await connectDB(process.env.DATABASE_URL);

        // 🔹 Login del bot con variable de entorno
        await client.login(process.env.DISCORD_TOKEN);

        // 🔹 Cargar eventos y comandos
        await cargarEvents(client);
        await cargarCommands(client);

        console.log(`✅ ${client.user.username} iniciado correctamente.`);
    } catch (err) {
        console.error('❌ Error al iniciar el bot:', err);
    }
})();
