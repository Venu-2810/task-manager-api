const express = require('express');
const app = express();




app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Task Manager API');
});



let tasks = [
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




app.get("/api/tasks", (req, res) => {
    res.status(200).json(tasks);
});

app.get("/api/tasks/:id", (req,res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        res.json(task);
    } else {
        res.status(404).json({ message: "Task not found" });
    }
   
});


app.post("/api/tasks", (req,res) => {
    const error = validateTask(req.body);
    
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        description: req.body.description,
        status: req.body.status || "pending",
        priority: req.body.priority || "low",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    tasks.push(newTask);
    res.status(201).json(newTask);

});


app.put("/api/tasks/:id", (req,res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (task === -1) {
        task.title = req.body.title || task.title;
        task.description = req.body.description || task.description;
        task.status = req.body.status || task.status;
        task.priority = req.body.priority || task.priority;
        task.updatedAt = new Date().toISOString();

        res.json(task);
    } else {
        res.status(404).json({ message: "Task not found" });
    }
        
});



app.delete("/api/tasks/:id", (req,res) => {
    const taskId = parseInt(req.params.id);
    const index = tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
        tasks.splice(index,1);
        res.json({ message: "Task deleted successfully"});
        res.status(404).json({ message:"Task not found"});
        
    } 
    
       
    
});


const PORT = 3000;
app.listen(PORT, () => { 
    console.log(`Server running on port ${PORT}`);
});



