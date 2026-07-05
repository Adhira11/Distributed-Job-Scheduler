const prisma = require("../config/prisma");

exports.registerWorker = async (req, res) => {
    try {

        const { name } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Worker name is required"
            });
        }

        const worker = await prisma.worker.create({
            data: {
                name,
                userId: req.user.id
            }
        });

        res.status(201).json({
            success: true,
            worker
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            error: err.message
        });

    }
};

exports.getWorkers = async (req, res) => {

    try {

        const workers = await prisma.worker.findMany({
            where: {
                userId: req.user.id
            }
        });

        res.json({
            success: true,
            workers
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            error: err.message
        });

    }

};
exports.heartbeat = async (req, res) => {
    try {
        const { workerId } = req.body;

        await prisma.worker.update({
            where: { id: workerId },
            data: {
                lastHeartbeat: new Date()
            }
        });

        await prisma.workerHeartbeat.create({
            data: {
                workerId
            }
        });

        res.json({
            success: true,
            message: "Heartbeat received"
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};