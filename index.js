const express = require('express');
const app = express();
const port = 3000;


app.use(express.json());


app.use((req, res, next) => {
    const timer = new Date().toISOString();
    console.log(`${timer} ${req.method} ${req.url}`);
    next();
});


const users = [
    { id: 1, name: "KingTuri", age: 16, work: "Fullstack Dev" }
];


app.get('/api/users', (req, res) => {
    return res.status(200).json({ users });
});


app.post('/api/users', (req, res) => {
    const { name, age, work } = req.body;


    if (!name || age === undefined || !work) {
        return res.status(400).json({ message: "name, age, and work are required" });
    }


    const newUser = {
        id: users.reduce((max, item) => Math.max(max, item.id), 0) + 1,
        name,
        age,
        work
    };


    users.push(newUser);
    return res.status(201).json({ newUser });
});


app.put('/api/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const theUser = users.find(u => u.id === id);


    if (!theUser) {
        return res.status(404).json({ message: "User not found" });
    }


    const { name, age, work } = req.body;
    if (name !== undefined) theUser.name = name;
    if (age !== undefined) theUser.age = age;
    if (work !== undefined) theUser.work = work;


    return res.status(200).json(theUser);
});


app.delete('/api/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);


    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }


    const [deletedUser] = users.splice(userIndex, 1);
    return res.status(200).json(deletedUser);
});


app.listen(port, () => {
    console.log(`Server is Listening On Port ${port}`);
});




