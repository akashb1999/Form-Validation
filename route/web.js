const express = require('express');
const Route = express();

const bodyParser = require('body-parser')

//use body parser for get data from form body
Route.use(bodyParser.json());
Route.use(bodyParser.urlencoded({ extended: true }));

const StudentController = require('../controller/StudentController');


// router.get('/', UserController.findAll);
// router.get('/:id', UserController.findOne);
// router.post('/', UserController.create);
// router.patch('/:id', UserController.update);
// router.delete('/:id', UserController.destroy);

Route.post('/student', StudentController.store);
Route.get('/allstudent', StudentController.allstudent);
Route.get('/edit/:id', StudentController.edit);
Route.patch('/update/:id', StudentController.update);
Route.delete('/delete/:id', StudentController.destroy);




module.exports = Route;