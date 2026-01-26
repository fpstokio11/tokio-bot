const {
    SlashCommandBuilder, 
    ChatInputCommandInteraction, 
    Client,
} = require('discord.js')

module.exports = {
    data: new SlashCommandBuilder()
        .setName('plantilla')
        .setDescription('Plantilla para todos los videos'),
    /**
     * 
     * @param {ChatInputCommandInteraction} interaction 
     * @param {Client} client 
     */
    async execute(interaction, client) {
        return interaction.reply({
            content: `Hola ${interaction.user}. ¿Cómo estás?`,
            ephemeral: true,
        });
    },
};
