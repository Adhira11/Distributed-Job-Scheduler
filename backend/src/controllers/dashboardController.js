const prisma = require("../config/prisma");

exports.getDashboard = async (req, res) => {
    try {

        const totalJobs = await prisma.job.count();

        const completedJobs = await prisma.job.count({
            where: {
                status: "COMPLETED"
            }
        });

        const queuedJobs = await prisma.job.count({
            where: {
                status: "QUEUED"
            }
        });

        const runningJobs = await prisma.job.count({
            where: {
                status: "RUNNING"
            }
        });

        const totalQueues = await prisma.queue.count();

        const totalWorkers = await prisma.worker.count();

        res.json({
            totalJobs,
            completedJobs,
            queuedJobs,
            runningJobs,
            totalQueues,
            totalWorkers
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
};