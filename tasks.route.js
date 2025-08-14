const express = require('express');
const router = express.Router();
const tasks = require('./tasks.model');

router.get('/api/tasks', (req, res) => {
    const { status, priority, search } = req.query;
    let filteredTasks = tasks;

    if (status) {
        filteredTasks = filteredTasks.filter(task => task.status === status);
    }

    if (priority) {
        filteredTasks = filteredTasks.filter(task => task.priority === priority);
    }

    if (search) {
        filteredTasks = filteredTasks.filter(task => task.title.includes(search) || task.description.includes(search));
    }

    res.json(filteredTasks);


});


router.get('/api/tasks/stats', (req,res) => {
    const stats = {
        status:{},
        priority:{}
    };

    tasks.forEach(task => {
        if (!stats.status[task.status]) {
            stats.status[task.status] = 0;
        }
        stats.status[task.status]++;

        if (!stats.priority[task.priority]) {
            stats.priority[task.priority] = 0;
        }
        stats.priority[task.priority]++;
    });

    res.json(stats);
});

module.exports = router;