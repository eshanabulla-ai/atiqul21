const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const username = process.argv[2];

if (!username) {
    console.error('Please provide a username to promote. Usage: node promote-admin.js <username>');
    process.exit(1);
}

async function promote() {
    try {
        const user = await prisma.user.update({
            where: { username },
            data: { role: 'ADMIN' }
        });
        console.log(`User ${user.username} is now an ADMIN.`);
    } catch (error) {
        console.error('Error promoting user:', error);
    } finally {
        await prisma.$disconnect();
    }
}

promote();
