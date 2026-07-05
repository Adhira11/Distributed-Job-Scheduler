const prisma = require("../config/prisma");

async function processJobs() {
    try {

        const job = await prisma.job.findFirst({
            where: {
                status: "QUEUED"
            },
            orderBy: {
                priority: "desc"
            }
        });

        if (!job) {
            console.log("No queued jobs.");
            return;
        }

        console.log(`Worker picked Job ${job.id}`);

        await prisma.job.update({
            where: {
                id: job.id
            },
            data: {
                status: "RUNNING",
                claimedAt: new Date(),
                startedAt: new Date()
            }
        });

        // Simulate processing
        await new Promise(resolve => setTimeout(resolve, 3000));

        // 70% success rate
        const success = Math.random() > 0.3;

        if (success) {

            await prisma.job.update({
                where: {
                    id: job.id
                },
                data: {
                    status: "COMPLETED",
                    completedAt: new Date()
                }
            });

            console.log(`Job ${job.id} completed.`);

        } else {

            console.log(`Job ${job.id} failed.`);

            const attempts = job.attempts + 1;

            if (attempts < job.maxAttempts) {

                await prisma.job.update({
                    where: {
                        id: job.id
                    },
                    data: {
                        attempts,
                        status: "QUEUED"
                    }
                });

                console.log(`Retrying Job ${job.id}`);

            } else {

                await prisma.deadLetterQueue.create({
                    data: {
                        jobId: job.id,
                        reason: "Maximum retries exceeded"
                    }
                });

                await prisma.job.update({
                    where: {
                        id: job.id
                    },
                    data: {
                        attempts,
                        status: "FAILED"
                    }
                });

                console.log(`Job ${job.id} moved to Dead Letter Queue`);

            }

        }

    } catch (err) {

        console.error(err);

    }
}

module.exports = processJobs;