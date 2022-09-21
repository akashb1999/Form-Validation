const express =  require('express')
const mongoose =  require('mongoose')

const app = express()


const userRoute=require('./route/userRoute');
app.use('/api',userRoute);

//store route
const StoreRoute=require('./route/storeRoute');
app.use('/api',StoreRoute);

//category route
const CategoryRoute=require('./route/categoryRoute');
app.use('/api',CategoryRoute);


//connect mongodb
const dbcon = "mongodb+srv://restApiNode:IW34FcUUrSGXSPDc@cluster0.ltpgr8s.mongodb.net/RestApi"
const port = process.env.PORT || 2000;

mongoose.connect(dbcon, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(result => {
        app.listen(port, () => {
            console.log(`server is running port at http://localhost:${port}`);
            console.log(`database connection successfully`);
        })
    }).catch(error => {
        console.log(error);
    })

  // https://nodejsrestapi-app.herokuapp.com/


  
  