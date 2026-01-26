const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { clientId, tokenBot } = require('../config.json');

async function cargarCommands(client) {
  const commands = [];
  const foldersPath = path.join(__dirname, '../Commands');
  const commandFolders = fs.readdirSync(foldersPath);

  for (const folder of commandFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs
      .readdirSync(commandsPath)
      .filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
      const filePath = path.join(commandsPath, file);
      const command = require(filePath);

      if ('data' in command && 'execute' in command) {
        commands.push(command.data.toJSON());
        client.commands.set(command.data.name, command);
      } else {
        console.log(`[WARNING] El comando ${filePath} no tiene "data" o "execute".`);
      }
    }
  }

  const rest = new REST({ version: '10' }).setToken(tokenBot);

  try {
    console.log(`Started refreshing ${commands.length} application (/) commands.`);

    const data = await rest.put(
      Routes.applicationCommands(clientId),
      { body: commands }
    );

    console.log(`Successfully reloaded ${data.length} application (/) commands.`);
  } catch (error) {
    console.log('Error al recargar los comandos:', error);
  }
}

module.exports = { cargarCommands };