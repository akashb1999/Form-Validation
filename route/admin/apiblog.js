const express=require('express');
const ApiRoute=express.Router();
const ApiBlogControlller=require('../../controller/apiblog')
const bodyParser = require('body-parser')

//use body parser for get data from form body
ApiRoute.use(bodyParser.json());
ApiRoute.use(bodyParser.urlencoded({ extended: true }));



ApiRoute.get('/allBlog',ApiBlogControlller.allBlog);
//view all category
ApiRoute.get('/showallcategory',ApiBlogControlller.showallcategory);
//view category wise post
ApiRoute.get('/category/:_id',ApiBlogControlller.category);

ApiRoute.get('/blogdetails/:slug',ApiBlogControlller.blogdetail);
ApiRoute.get('/letest-post',ApiBlogControlller.latestPost);

//filter data 
ApiRoute.get('/post-filter',ApiBlogControlller.filetr);

module.exports=ApiRoute;