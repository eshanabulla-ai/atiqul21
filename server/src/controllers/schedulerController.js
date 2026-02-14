const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createMessage = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { content, targetNumber, scheduledAt } = req.body;

        if (!content || !targetNumber || !scheduledAt) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newMessage = await prisma.scheduledMessage.create({
            data: {
                userId,
                content,
                targetNumber,
                scheduledAt: new Date(scheduledAt),
                status: 'PENDING'
            }
        });

        res.status(201).json(newMessage);
    } catch (error) {
        console.error('Create message error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.getMessages = async (req, res) => {
    try {
        const userId = req.user.userId;
        const messages = await prisma.scheduledMessage.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(messages);
    } catch (error) {
        console.error('Get messages error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.deleteMessage = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { id } = req.params;

        // Check ownership
        const msg = await prisma.scheduledMessage.findUnique({ where: { id } });
        if (!msg || msg.userId !== userId) {
            return res.status(404).json({ error: 'Message not found' });
        }

        await prisma.scheduledMessage.delete({ where: { id } });
        res.json({ message: 'Message deleted' });
    } catch (error) {
        console.error('Delete message error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}
