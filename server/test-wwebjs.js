require('dotenv').config();
const { Client, LocalAuth } = require('whatsapp-web.js');

const client = new Client({
    authStrategy: new LocalAuth({ clientId: 'test-client' }),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        executablePath: process.env.PUPPETEER_EXECUTABLE_PATH
    }
});

console.log('Initializing client...');

client.on('qr', (qr) => {
    console.log('QR RECEIVED', qr);
    process.exit(0);
});

client.on('ready', () => {
    console.log('READY');
    process.exit(0);
});

client.on('auth_failure', msg => {
    console.error('AUTHENTICATION FAILURE', msg);
    process.exit(1);
});

client.initialize().catch(err => {
    console.error('INITIALIZATION ERROR', err);
    process.exit(1);
});
