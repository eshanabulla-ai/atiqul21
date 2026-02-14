const cron = require('node-cron');
const { PrismaClient } = require('@prisma/client');
const whatsappService = require('./whatsappClient');
const prisma = new PrismaClient();

const initScheduler = () => {
    console.log('Scheduler service started...');

    // Run every minute
    cron.schedule('* * * * *', async () => {
        console.log('Running scheduled message check...');
        try {
            const now = new Date();
            const pendingMessages = await prisma.scheduledMessage.findMany({
                where: {
                    status: 'PENDING',
                    scheduledAt: {
                        lte: now
                    }
                },
                include: {
                    user: true
                }
            });

            console.log(`Found ${pendingMessages.length} pending messages.`);

            for (const msg of pendingMessages) {
                try {
                    // Check if user has active session
                    const client = await whatsappService.getClient(msg.userId);

                    if (!client) {
                        console.log(`Client not ready for user ${msg.userId}, skipping.`);
                        // Optionally update status to FAILED or leave PENDING to retry
                        continue;
                    }

                    console.log(`Sending message ${msg.id} to ${msg.targetNumber}`);
                    await whatsappService.sendMessage(msg.userId, msg.targetNumber, msg.content);

                    // Update status
                    await prisma.scheduledMessage.update({
                        where: { id: msg.id },
                        data: { status: 'SENT' }
                    });
                    console.log(`Message ${msg.id} sent successfully.`);

                } catch (error) {
                    console.error(`Failed to send message ${msg.id}:`, error);
                    await prisma.scheduledMessage.update({
                        where: { id: msg.id },
                        data: { status: 'FAILED' }
                    });
                }
            }

        } catch (error) {
            console.error('Error in scheduler logic:', error);
        }
    });
};

module.exports = initScheduler;
