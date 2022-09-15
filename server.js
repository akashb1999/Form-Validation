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


const MONGODB_URL = "mongodb+srv://restApiNode:IW34FcUUrSGXSPDc@cluster0.ltpgr8s.mongodb.net/RestApi"
const port = 5000
mongoose
  .connect(MONGODB_URL)
  .then(() => {
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch((error) => console.log(`${error} did not connect`));


  
  