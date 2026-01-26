const { Client, ChatInputCommandInteraction } = require("discord.js")

module.exports = {
    name: "interactionCreate",
    /**
     * @param {ChatInputCommandInteraction} interaction
     * @param {Client} client 
     */
    async execute(interaction, client) {
        if (!interaction.isChatInputCommand()) return;
        const command = interaction.client.commands.get(interaction.commandName);

        if (!command)
            return interaction.reply({
                content: `Hola ${interaction.user} ese comando no está valido por el momento`,
                ephemeral: true
            });

        try {
            await command.execute(interaction);
        } catch (error) {
            console.log(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({
                    content: `Ocurrio un error al tratar de usar este comando`,
                    ephemeral: true,
                });
            } else {
                await interaction.reply({
                    content: `Ocurrio un error al tratar de usar este comando`,
                    ephemeral: true,
                });
            }
        }
    }
}