const {
    SlashCommandBuilder,
    PermissionFlagsBits,
    ChannelType,
    EmbedBuilder,
} = require("discord.js");
const WelcomeSystem = require("../../Models/welcomeSchema");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("welcome-system")
        .setDescription("Configura el sistema de bienvenida del servidor.")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addChannelOption(option =>
            option
                .setName("canal")
                .setDescription("Selecciona el canal de bienvenida")
                .addChannelTypes(ChannelType.GuildText)
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName("mensaje")
                .setDescription("Mensaje de bienvenida. Usa {user}, {server}, {members}")
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName("color")
                .setDescription("Color HEX del embed (#00ffcc)")
                .setRequired(false)
        )
        .addStringOption(option =>
            option
                .setName("imagen")
                .setDescription("URL de imagen del embed")
                .setRequired(false)
        )
        .addStringOption(option =>
            option
                .setName("reglas")
                .setDescription("URL del canal de reglas")
                .setRequired(false)
        )
        .addStringOption(option =>
            option
                .setName("tiktok")
                .setDescription("URL de tu TikTok")
                .setRequired(false)
        ),

    async execute(interaction) {
        const channel = interaction.options.getChannel("canal");
        const message = interaction.options.getString("mensaje");
        const color = interaction.options.getString("color") || "#00ffcc";
        const image = interaction.options.getString("imagen") || null;
        const reglas = interaction.options.getString("reglas") || null;
        const tiktok = interaction.options.getString("tiktok") || null;

        await interaction.deferReply({ ephemeral: true });

        try {
            await WelcomeSystem.findOneAndUpdate(
                { guildId: interaction.guild.id },
                {
                    guildId: interaction.guild.id,
                    channelId: channel.id,
                    systemOptions: true,
                    welcomeMessage: message,
                    welcomeColor: color,
                    welcomeImage: image,
                    rulesURL: reglas,
                    tiktokURL: tiktok,
                },
                { upsert: true, new: true }
            );

            const embed = new EmbedBuilder()
                .setTitle("✅ Sistema de Bienvenidas Configurado")
                .setDescription(`Canal: ${channel}\nMensaje: ${message}`)
                .setColor(color);

            await interaction.editReply({
                content: "🎉 El sistema de bienvenida se configuró correctamente.",
                embeds: [embed],
            });
        } catch (err) {
            console.error(err);
            await interaction.editReply("❌ Hubo un error al guardar la configuración.");
        }
    },
};
