const { 
  Client, 
  GatewayIntentBits 
} = require("discord.js");

const config = require("./config.json");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.once("ready", () => {
  console.log(`✅ Bot online como ${client.user.tag}`);
});

// QUANDO ALGUÉM ENTRAR NO SERVIDOR
client.on("guildMemberAdd", async (member) => {
  try {
    const cargo = member.guild.roles.cache.get(config.cargoId);
    if (!cargo) return;

    await member.roles.add(cargo);
    console.log(`✔ Cargo adicionado para ${member.user.tag}`);
  } catch (err) {
    console.error("Erro ao adicionar cargo:", err);
  }
});

client.login(config.token);
