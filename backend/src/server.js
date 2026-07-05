require("dotenv").config();

const app = require("./app");
const processJobs = require("./workers/jobWorker");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Run worker every 5 seconds
setInterval(processJobs, 5000);