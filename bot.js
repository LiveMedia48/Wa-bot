function showLiveMediaBanner() {
  if (process.stdout.isTTY) console.clear();

  console.log('\x1b[1;32m' + String.raw\`
 _     _             __  __          _ _        
| |   (_)_   _____  |  \\/  | ___  __| (_) __ _ 
| |   | \\ \\ / / _ \\ | |\\/| |/ _ \\/ _\` | |/ _\` |
| |___| |\\ V /  __/ | |  | |  __/ (_| | | (_| |
|_____|_| \\_/ \\___| |_|  |_|\\___|\\__,_|_|\\__,_|
\` + '\x1b[0m');

  console.log('\x1b[0;91m' + String.raw\`
 _____       _            _        _                            _            
| ____|_ __ | |_ ___ _ __| |_ __ _(_)_ __  _ __ ___   ___ _ __ | |_ 
|  _| | '_ \\| __/ _ \\ '__| __/ _\` | | '_ \\| '_ \` _ \\ / _ \\ '_ \\| __|
| |___| | | | ||  __/ |  | || (_| | | | | | | | | | |  __/ | | | |_ 
|_____|_| |_|\\__\\___|_|   \\__\\__,_|_|_| |_|_| |_| |_|\\___|_| |_|\\__|
\` + '\x1b[0m');

  console.log('\x1b[0;90mDEVELOPMENT • AUTOMATION • OPEN SOURCE • AI INNOVATION • DIGITAL SOLUTIONS\x1b[0m\\n');
}

showLiveMediaBanner();

const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys")
const qrcode = require("qrcode-terminal")

async function start() {
    const { state, saveCreds } = await useMultiFileAuthState("auth")

    const sock = makeWASocket({
        auth: state
    })

    sock.ev.on("creds.update", saveCreds)

    sock.ev.on("connection.update", (update) => {
        const { connection, qr } = update

        if (qr) {
            console.log("Scan QR below:")
            qrcode.generate(qr, { small: true })
        }

        if (connection === "open") {
            console.log("✅ BOT CONNECTED")
        }
    })

    sock.ev.on("messages.upsert", async ({ messages }) => {
        const m = messages[0]
        if (!m.message) return

        const text = m.message.conversation || m.message.extendedTextMessage?.text

        if (text === ".ping") {
            await sock.sendMessage(m.key.remoteJid, { text: "pong 🏓" })
        }
    })
}

start()
