const express = require('express');
const app = express();

app.use(express.json());

const todo = [
    { id: 1, name: 'Homework for Mark', due: 'Monday', status: 'Complete'},
    { id: 2, name: 'Wash Car', due: 'Tuesday', status: 'Not Complete'},
    { id: 3, name: 'Homework for Alec', due: 'Wednesday', status: 'Not Complete'},
    { id: 4, name: 'Do Laundry', due: 'Tuesday', status: 'Not Complete'},
    { id: 5, name: 'Get Groceries', due: 'Tuesday', status: 'Complete'}
];

app.get('/', (req, res) => {
    res.send(todo);
});

app.get('/api/todo', (req, res) => {
    res.send(todo);
});

app.get('/api/todo/:id', (req, res) => {
    const todo = todo.find(
        c => c.id === parseInt(req.params.id)
    );

    if (!todo) {
        return res.status(404).send(
            'The TODO with the given ID was not found.'
        );
    }

    res.send(todo);
});

app.post('/api/todo', (req, res) => {

    if (!req.body.name || req.body.name.length < 3) {
        return res.status(400).send(
            'Name is required and should be minimum 3 characters.'
        );
    }

    const todo = {
        id: todo.length + 1,
        name: req.body.name,
        due: req.body.due
    };

    todo.push(todo);

    res.send(todo);
});

app.put('/api/todo/:id', (req, res) => {

    const todo = todo.find(
        c => c.id === parseInt(req.params.id)
    );

    if (!todo) {
        return res.status(404).send(
            'The TODO with the given ID was not found.'
        );
    }

    if (!req.body.name || req.body.name.length < 3) {
        return res.status(400).send(
            'Name is required and should be minimum 3 characters.'
        );
    }

    todo.name = req.body.name;

    res.send(todo);
});

app.delete('/api/todo/:id', (req, res) => {

    const todo = todo.find(
        c => c.id === parseInt(req.params.id)
    );

    if (!todo) {
        return res.status(404).send(
            'The todo with the given ID was not found.'
        );
    }

    const index = todo.indexOf(todo);

    todo.splice(index, 1);

    res.send(todo);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Listening on port ${port}...`);
});