const express=require('express');
const HomeRoute=express.Router();


const DashboardController=require('../../controller/admin/dashboardController')




HomeRoute.get('/dashboard',DashboardController.dahboard);
HomeRoute.get('/category',DashboardController.category);

HomeRoute.post('/category/post',DashboardController.category_post);


//blog route
HomeRoute.get('/blog',DashboardController.blog);
HomeRoute.get('/blog/add',DashboardController.blog_add);
HomeRoute.post('/blog/create',DashboardController.blog_create);



module.exports=HomeRoute