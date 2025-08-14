#Project Description
This project is about creating a Personal Task Manager web application using Node.js and Express.js. It allows users to manage their daily tasks through a RESTful API with full CRUD(Create, Read, Update, Delete) operations. 

#Installation instructions
1.First, download and install Node.js on your computer.
2.Open the command prompt on your computer.
3.Create a new folder for your project and navigate to that folder in the command prompt.
4.Run the command npm init to create a new Node.js project.
5.Install Express.js by running the command npm install express.
6.Create a new file called app.js and add your code to it.
7.Run the command node app.js to start the server.
8.Open a web browser and go to http://localhost:3000/api/tasks to see if it is working.


#API endpoint documentation
1.Create a new task
URL:http://localhost:3000/api/tasks
Method:POST
Requset Body:id,description,title,status,priority,createdAt,updatedAt
Response:The newly created task with its id

2.Get all tasks
URL:http://localhost:3000/api/tasks
Method:GET
Response:A list of all tasks

3.Get a task by id
URL:http://localhost:3000/api/tasks/3
Method:GET
Response:The task with the specified id

4.Update a task
URL:http://localhost:3000/api/tasks/5   
Method:PUT
Requset Body:id,description,title,status,priority,createdAt,updatedAt
Response:The updated task

5.Delete a task
URL:http://localhost:3000/api/tasks/5   
Method:DELETE
Response: A message confirming the task has been deleted


#Example requests and responses
1.Create a new task
request:POST /api/tasks
request body:{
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

response:{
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

2.Get all tasks
Request:GET /api/tasks
Response:{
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

3.Get a task by ID 
Request:GET /api/tasks/3
Response:{
    "id":3,
    "title":"Test API endpoints",
    "description":"Write unit tests for the task manager API endpoints",
    "status":"pending",
    "priority":"low",
    "createdAt":"2025-01-17T14:00:00Z",
    "updatedAt":"2025-01-17T14:00:00Z"
}

4.Update a task
Request:PUT /api/tasks/4
Request Body:{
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

response:{
    "id":4,
    "title":"Deploy API to production",
    "description":"Deploy the task manager API to a production environment",
    "status":"pending",
    "priority":"high",
    "createdAt":"2025-01-18T10:00:00Z",
    "updatedAt":"2025-01-18T10:00:00Z"
}


5.Delete a task
Request:DELETE /api/tasks/4
Response:{"message":"Task deleted successfully"}



#How to run the application
1.Open the terminal 
2.start the server
3.Open a tool like Postman
4.Test the API endpoints
