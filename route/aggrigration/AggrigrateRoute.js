const exptess=require('express');
const AggrigrateRoute=exptess.Router();

const AggrigrationController=require('../../controller/aggrigrate/AggrigrateController');

AggrigrateRoute.post('/add-address',AggrigrationController.add_address);
AggrigrateRoute.post('/add-employee',AggrigrationController.add_employee);
AggrigrateRoute.get('/gett',AggrigrationController.getAllData);




module.exports=AggrigrateRoute