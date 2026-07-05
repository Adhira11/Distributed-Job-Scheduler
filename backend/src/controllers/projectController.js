const prisma = require("../config/prisma");

exports.createProject = async (req, res) => {

    try {

        const { name, description, organizationId } = req.body;

        const project = await prisma.project.create({

            data: {

                name,

                description,

                organizationId,

                userId: req.user.id

            }

        });

        res.status(201).json(project);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

exports.getProjects = async (req, res) => {

    try {

        const projects = await prisma.project.findMany({

            where: {

                userId: req.user.id

            }

        });

        res.json(projects);

    } catch (err) {

        res.status(500).json({
            message: "Server Error"
        });

    }

};