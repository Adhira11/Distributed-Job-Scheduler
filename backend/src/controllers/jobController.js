const prisma = require("../config/prisma");

exports.createJob = async (req, res) => {
    try {

        const {
            title,
            payload,
            queueId,
            priority,
            scheduledAt
        } = req.body;

        const job = await prisma.job.create({
            data: {
                title,
                payload,
                queueId,
                priority,
                scheduledAt
            }
        });

        res.status(201).json(job);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            error: err.message
        });

    }
};

exports.getJobs = async (req, res) => {

    try {

        const jobs = await prisma.job.findMany({
            include: {
                queue: true
            }
        });

        res.json(jobs);

    } catch (err) {

        res.status(500).json({
            success: false,
            error: err.message
        });

    }

};