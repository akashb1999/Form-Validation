const express=require('express');
const HomeRoute=express.Router();
const DashboardController=require('../../controller/admin/dashboardController')


HomeRoute.get('/dashboard',DashboardController.dahboard)
HomeRoute.get('/category',DashboardController.category)
HomeRoute.get('/category/add',DashboardController.category_add)
HomeRoute.post('/category/post',DashboardController.category_post)



module.exports=HomeRoute