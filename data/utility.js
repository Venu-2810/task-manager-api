const fs = require('fs');
const path = require('path');

const dataFile = () => {
    const data = fs.readFileSync(dataFile, 'utf8');
    return JSON.parse(data);
};

const writeTasks = (tasks) => {
    const data = JSON.stringify(tasks,null,2);
    fs.writeFileSync(dataFile, data);
};

module.exports = { readTasks, writeTasks};