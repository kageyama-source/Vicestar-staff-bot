require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildVoiceStates, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent
    ] 
});

const TARGET_CHANNEL_ID = '1521590014599757987';
const VOICE_CHANNEL_ID = '1488310657903497337';

client.once('ready', async (c) => {
    console.log(`${c.user.tag} ayakta babuş.`);
    
    try {
        const channel = await client.channels.fetch(VOICE_CHANNEL_ID);
        if (channel) {
            joinVoiceChannel({
                channelId: channel.id,
                guildId: channel.guild.id,
                adapterCreator: channel.guild.voiceAdapterCreator,
                selfDeaf: true,
                selfMute: true
            });
            console.log('sese gömüldüm.');
        }
    } catch (err) {
        console.log('ses kanalına giremedim hoca: ', err.message);
    }
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    // --- BAN SİSTEMİ ---
    if (message.channel.id === TARGET_CHANNEL_ID) {
        if (message.member && message.member.bannable) {
            await message.member.ban({ reason: 'yasaklı kanala mesaj attı' }).catch(console.error);
        }
    }

    // --- SA / AS SİSTEMİ ---
    if (message.content.toLowerCase() === 'sa') {
        const embed = new EmbedBuilder()
            .setColor(0x2f3136)
            .setDescription('**Aleykumselam babuş, hoş geldin.**');
        message.reply({ embeds: [embed] });
    }

    // --- PİNGLEME SİSTEMİ ---
    if (message.content.includes('@joseft')) {
        message.reply('o adamı pingleme yarram');
    }

    // --- SUNUCU LİSTELEME ---
    if (message.content === '!servers') {
        const embed = new EmbedBuilder()
            .setTitle('--- SUNUCULARIMIZ ---')
            .setColor(0x000000)
            .addFields(
                { name: 'İstanbul Gaming', value: 'discord.gg/istanbulgaming', inline: true },
                { name: 'Z Gun', value: 'discord.gg/zgun', inline: true },
                { name: 'PornHub', value: 'www.pornhub.com', inline: true }
            );
        message.channel.send({ embeds: [embed] });
    }
});

client.login(process.env.TOKEN);
