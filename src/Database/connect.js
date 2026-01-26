const mongoose = require("mongoose");

async function connectDB(uri) {
    try {
        if (!uri) {
            console.log("❌ No se proporcionó la URI de la base de datos.");
            return;
        }

        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log("✅ Conexión exitosa a MongoDB Atlas.");
    } catch (error) {
        console.error("❌ Error al conectar con la base de datos:", error);
    }
}

module.exports = connectDB;
