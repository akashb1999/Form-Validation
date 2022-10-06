const express=require('express');
const HomeRoute=express.Router();
const DashboardController=require('../../controller/admin/dashboardController')


HomeRoute.get('/dashboard',DashboardController.dahboard)



module.exports=HomeRoute