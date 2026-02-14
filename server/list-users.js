const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function listUsers() {
    try {
        const users = await prisma.user.findMany();
        console.log('Users found:', users);
        if (users.length === 1) {
            console.log('Only one user found. Promoting automatically...');
            await prisma.user.update({
                where: { id: users[0].id },
                data: { role: 'ADMIN' }
            });
            console.log(`User ${users[0].username} promoted to ADMIN.`);
        }
    } catch (error) {
        console.error('Error listing users:', error);
    } finally {
        await prisma.$disconnect();
    }
}

listUsers();
