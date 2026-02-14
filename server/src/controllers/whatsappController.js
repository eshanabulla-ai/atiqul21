const whatsappService = require('../services/whatsappClient');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getStatus = async (req, res) => {
    try {
        const userId = req.user.userId;
        const session = await prisma.session.findFirst({ where: { userId } });

        if (!session) {
            return res.json({ status: 'DISCONNECTED', qr: null });
        }

        let qrCode = null;
        if (session.data) {
            const data = JSON.parse(session.data);
            qrCode = data.qr || null;
        }

        res.json({ status: session.status, qr: qrCode });
    } catch (error) {
        console.error('Get status error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.initializeSession = async (req, res) => {
    try {
        const userId = req.user.userId;
        // Check if already connected
        const existingSession = await prisma.session.findFirst({ where: { userId } });
        if (existingSession && existingSession.status === 'CONNECTED') {
            return res.json({ message: 'Already connected' });
        }

        // Initialize client (starts QR generation)
        whatsappService.initializeClient(userId);

        res.json({ message: 'Initialization started. Check status for QR code.' });
    } catch (error) {
        console.error('Init session error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.logout = async (req, res) => {
    try {
        const userId = req.user.userId;
        const client = await whatsappService.getClient(userId);
        if (client) {
            await client.destroy();
        }

        // Update DB
        const session = await prisma.session.findFirst({ where: { userId } });
        if (session) {
            await prisma.session.update({
                where: { id: session.id },
                data: { status: 'DISCONNECTED', data: '{}' }
            });
        }

        res.json({ message: 'Logged out successfully' });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
