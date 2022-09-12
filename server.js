const express =  require('express')
const mongoose =  require('mongoose')

const app = express()


const userRoute=require('./route/userRoute');
app.use('/api',userRoute);


const MONGODB_URL = "mongodb+srv://restApiNode:IW34FcUUrSGXSPDc@cluster0.ltpgr8s.mongodb.net/RestApi"
const port = 5000
mongoose
  .connect(MONGODB_URL)
  .then(() => {
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch((error) => console.log(`${error} did not connect`));


  
  