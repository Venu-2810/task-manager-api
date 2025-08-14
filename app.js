const express = require('express');
const app = express();


app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Task Manager API');
});

const tasks = [
    {
    "id":1,
    "title":"Complete Node.js assignment",
    "description":"Build a task manager API using Express",
    "status":"pending",
    "priority":"high",
    "createdAt":"2025-01-15T10:30:00Z",
    "updatedAt":"2025-01-15T10:30:00Z"
},
{
    "id":2,
    "title":"Implement authentication",
    "description":"Add user authentication to the task manager API",
    "status":"pending",
    "priority":"medium",
    "createdAt":"2025-01-16T12:00:00Z",
    "updatedAt":"2025-01-16T12:00:00Z"
},
{
    "id":3,
    "title":"Test API endpoints",
    "description":"Write unit tests for the task manager API endpoints",
    "status":"pending",
    "priority":"low",
    "createdAt":"2025-01-17T14:00:00Z",
    "updatedAt":"2025-01-17T14:00:00Z"
},
{
    "id":4,
    "title":"Deploy API to production",
    "description":"Deploy the task manager API to a production environment",
    "status":"pending",
    "priority":"high",
    "createdAt":"2025-01-18T10:00:00Z",
    "updatedAt":"2025-01-18T10:00:00Z"
}

];



app.get('/api/tasks', (req,res) => {
    const {status, priority, search} = req.query;
    let filteredTasks = tasks;

    console.log('Tasks:', tasks);
    console.log('Search query:', search);


    if(status) {
        filteredTasks = filteredTasks.filter(task => task.status === status );
    }

    if(priority) {
        filteredTasks = filteredTasks.filter(task => task.priority === priority );
    }

    if(search) {
        filteredTasks = tasks.filter(task => JSON.stringify(task).toLowerCase().includes(search.toLowerCase()));
    }
        
    

    res.json(filteredTasks);
});

app.get('/api/tasks/stats', (req,res) => {
    const stats = {
        status: {},
        priority: {}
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




const PORT = 3000;
app.listen(PORT, () => { 
    console.log(`Server running on port ${PORT}`);
});


module.exports = app;




