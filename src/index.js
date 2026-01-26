const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const config = require('./config.json');
const { cargarEvents } = require('./Handlers/EventHandler');
const { cargarCommands } = require('./Handlers/commandHandler');
const connectDB = require('./Database/connect'); // 🔹 Importamos la función de conexión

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

console.log('TOKEN:', config.tokenBot);

(async () => {
    try {
        // 🔹 Conectamos a la base de datos ANTES de iniciar el bot
        await connectDB(config.databaseURL);

        // 🔹 Iniciamos sesión en Discord
        await client.login(config.tokenBot);

        // 🔹 Cargamos eventos y comandos
        await cargarEvents(client);
        await cargarCommands(client);

        console.log(`✅ ${client.user?.username || 'Bot'} iniciado correctamente.`);
    } catch (err) {
        console.error('❌ Error al iniciar el bot:', err);
    }
})();
