async function cargarEvents(Client) {
    const fs = require("node:fs");
    const path = require("node:path");

    const foldersPath = path.join(__dirname, "..", "events");
    const eventFolders = fs.readdirSync(foldersPath);

    for (const folder of eventFolders) {
        const eventsPath = path.join(foldersPath, folder);
        const eventFiles = fs
            .readdirSync(eventsPath)
            .filter((file) => file.endsWith(".js"));
        for (const file of eventFiles) {
            const filePath = path.join(eventsPath, file);
            const event = require(filePath);
            if (event.once) {
                Client.once(event.name, (...args) => event.execute(...args));
            } else {
                Client.on(event.name, (...args) => event.execute(...args))
            }
        }
    }
}

module.exports = { cargarEvents }
