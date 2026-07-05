const prisma = require("../config/prisma");

exports.createQueue = async (req, res) => {
    try {

        const {
            name,
            priority,
            concurrency,
            projectId,
            retryPolicyId
        } = req.body;

        const queue = await prisma.queue.create({
            data: {
                name,
                priority,
                concurrency,
                projectId,
                retryPolicyId
            }
        });

        res.status(201).json(queue);

    } catch (err) {

        console.error(err);

        res.status(500).json({
        success: false,
        error: err.message
    });
    }
};

exports.getQueues = async (req, res) => {

    try {

        const queues = await prisma.queue.findMany({
            include: {
                jobs: true
            }
        });

        res.json(queues);

    } catch (err) {

        res.status(500).json({
            message: "Server Error"
        });

    }

};