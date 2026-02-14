const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal'); // For server logs
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class WhatsAppService {
    constructor() {
        this.clients = new Map(); // userId -> Client instance
    }

    async initializeClient(userId) {
        if (this.clients.has(userId)) {
            return this.clients.get(userId);
        }

        console.log(`Initializing client for user ${userId}`);

        const client = new Client({
            authStrategy: new LocalAuth({ clientId: userId }),
            puppeteer: {
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox'],
                executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined
            }
        });

        client.on('qr', (qr) => {
            console.log(`QR Code for ${userId}:`, qr);
            // TODO: Emit QR code to frontend via WebSocket or save to DB/Memory for polling
            this.updateSessionStatus(userId, 'QR_Generated', qr);
        });

        client.on('ready', () => {
            console.log(`Client is ready for user ${userId}!`);
            this.updateSessionStatus(userId, 'CONNECTED');
        });

        client.on('authenticated', () => {
            console.log(`Client authenticated for user ${userId}`);
        });

        client.on('auth_failure', msg => {
            console.error(`Auth failure for user ${userId}:`, msg);
            this.updateSessionStatus(userId, 'AUTH_FAILED');
        });

        client.on('disconnected', (reason) => {
            console.log(`Client disconnected for user ${userId}:`, reason);
            this.updateSessionStatus(userId, 'DISCONNECTED');
            this.clients.delete(userId);
        });

        // Initialize the client
        try {
            await client.initialize();
            this.clients.set(userId, client);
        } catch (error) {
            console.error(`Failed to initialize client for user ${userId}:`, error);
        }

        return client;
    }

    async updateSessionStatus(userId, status, qr = null) {
        // Logic to update session in DB or memory
        // For now, we update the Session model
        try {
            const sessionData = qr ? JSON.stringify({ qr }) : JSON.stringify({});

            // Find existing session
            const existingSession = await prisma.session.findFirst({ where: { userId } });

            if (existingSession) {
                await prisma.session.update({
                    where: { id: existingSession.id },
                    data: { status, data: sessionData }
                });
            } else {
                await prisma.session.create({
                    data: {
                        userId,
                        status,
                        data: sessionData
                    }
                });
            }
        } catch (e) {
            console.error("Error updating session status:", e);
        }
    }

    async sendMessage(userId, number, message) {
        const client = this.clients.get(userId);
        if (!client) {
            throw new Error('Client not initialized for this user');
        }

        // Format number: remove + and ensure @c.us
        const formattedNumber = number.replace('+', '') + '@c.us';

        try {
            const response = await client.sendMessage(formattedNumber, message);
            return response;
        } catch (error) {
            console.error(`Error sending message for user ${userId}:`, error);
            throw error;
        }
    }

    async getClient(userId) {
        return this.clients.get(userId);
    }
}

module.exports = new WhatsAppService();
