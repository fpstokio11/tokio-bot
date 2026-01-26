const { Client, GatewayIntentBits, Events, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages
    ]
});

// Configuración de bienvenida
const WELCOME_CHANNEL_ID = "1428079034922958848";
const WELCOME_COLOR = "#b0c2f2";
const WELCOME_IMAGE = "https://i.pinimg.com/originals/af/97/5a/af975a5c338c2d8b89598dc9211ed3d4.gif";
const RULES_URL = "https://discord.com/channels/1427828233927397397"; // tu canal de reglas
const TIKTOK_URL = "https://www.tiktok.com/@fps.tokio?is_from_webapp=1&sender_device=pc";

// Evento cuando un miembro se une
client.on(Events.GuildMemberAdd, async (member) => {
    try {
        console.log(`Se unió un nuevo miembro: ${member.user.tag}`);

        const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);
        if (!channel) {
            console.log("❌ No se encontró el canal de bienvenida.");
            return;
        }

        const message = `¡Hola ${member}, bienvenido/a a **${member.guild.name}**! Somos **${member.guild.memberCount}** miembros ahora.`;

        const embed = new EmbedBuilder()
            .setTitle(`¡Bienvenido/a a ${member.guild.name}! 🎉`)
            .setDescription(message)
            .setColor(WELCOME_COLOR)
            .setImage(WELCOME_IMAGE)
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setTimestamp();

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setLabel("📜 Reglas")
                    .setStyle(ButtonStyle.Link)
                    .setURL(RULES_URL),
                new ButtonBuilder()
                    .setLabel("🎵 TikTok")
                    .setStyle(ButtonStyle.Link)
                    .setURL(TIKTOK_URL)
            );

        await channel.send({ embeds: [embed], components: [row] });

    } catch (error) {
        console.error("❌ Error al enviar mensaje de bienvenida:", error);
    }
});

// Token del bot
client.login("MTQyNzgyNDAzNTA4OTA4ODYxNA.GRjVk8.CzyS0kBtlx6VSThFrR5TGhvn9GomWK6v8Z29ao");
