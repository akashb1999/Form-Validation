const User = require('../model/userModel');
const bcryptjs = require('bcryptjs');
const config = require('../config/config')
const jwt = require('jsonwebtoken');
const nodemailer=require('nodemailer');
const randomstring=require('randomstring')

//reset password mail
const resetPasswordMail=async(name,email,token)=>{
    try{
        const transPorter=nodemailer.createTransport({
            host:'smtp.gmail.com',
            port:587,
            requireTLS:true,
            auth:{
                user:config.email,
                pass:config.password
            }
        });

        const mailOption={
            from:config.email,
            to:email,
            subject:"for reset password",
            html:'<p> Hi..'+name+',</p> plz copy the link and <a href="http://localhost:5000/api/reset-password?token='+token+'">reset your password</a> '
        }

        transPorter.sendMail(mailOption,function(err,info){
            if(err){
                console.log(err);
            } else{
                console.log("mail send",info.response);
            }
        })

    } catch(error){
        res.status(400).send({success:false,msg:error.message})
    }
}

//token create
const createToken = async (id) => {

    try {
        const token = await jwt.sign({ _id: id }, config.secret_jwt, { expiresIn: "1h" });
        return token;

    } catch (error) {
        res.status(400).send(error.message);
    }
}


//for password checking method
const securePassword = async (password) => {
    try {
        const passwordHash = await bcryptjs.hash(password, 10);
        return passwordHash;
    } catch (error) {
        res.status(400).send(error.message);
    }
}

const register_user = async (req, res) => {
    try {

        const setpassword = await securePassword(req.body.password)
        const userModel = new User({
            name: req.body.name,
            email: req.body.email,
            mobile: req.body.mobile,
            password: setpassword,
            image: req.file.filename,
            type: req.body.type,
        });
        const userData = await userModel.collection.findOne({ email: req.body.email })
        if (userData) {
            res.status(404).send({ success: false, msg: "This email already exist" });
        } else {
            const user_data = await userModel.save();
            const tokendata = await createToken(user_data._id)
            res.status(200).send({ success: true, data: user_data, "token": tokendata });
        }

    } catch (error) {
        res.status(400).send(error.message);
        console.log(error.message);
    }
}

//login method
const user_login = async (req, res) => {

    // try {
    //     const email = req.body.email;
    //     const password = req.body.password;
    //     const userData = await User.findOne({ email: email });
    //     if (userData) {
    //         const passwordMatch = await bcryptjs.compare(password, userData.password);
    //         const tokenData=await createToken(userData._id)
    //         if (passwordMatch) {
    //             const userResult={
    //                 _id:userData,
    //                 name:userData.name,
    //                 email:userData.email,
    //                 password:userData.password,
    //                 image:userData.image,
    //                 mobile:userData.mobile,
    //                 type:userData.type,
    //                 token:tokenData    
    //             }
    //             const response={
    //                 success:true,
    //                 msg:"user details",
    //                 data:userResult

    //             }
    //             res.status(200).send(response)
    //         }
    //         else {
    //             res.status(200).send({ success: false, msg: "login detail incurrect dhdfhdfh" })
    //         }

    //     } else {
    //         res.status(200).send({ success: false, msg: "login detail incurrect" })
    //     }
    // } catch (error) {
    //     res.status(404).send(error.message);
    // }




    try {
        // Get user input
        const { email, password } = req.body;

        // Validate user input
        if (!(email && password)) {
            res.status(400).send("All input is required");
        }
        // Validate if user exist in our database
        const user = await User.findOne({ email });

        if (user && (await bcryptjs.compare(password, user.password))) {
            // Create token
            const tokendata = await createToken(user._id)
            //   const token = jwt.sign(
            //     { user_id: user._id, email },
            //     config.secret_jwt,
            //     {
            //       expiresIn: "2h",
            //     }
            //   );

            // save user token
            //const tokendata=user.token;

            // user
            res.status(200).json({ "user": user, "token": tokendata });
        }
        res.status(400).send("Invalid Credentials");
    } catch (err) {
        console.log(err);
    }


}
//check authenticated user or not
const test = (req, res) => {
    return res.status(201).send({ success: true, msg: "Welcome 🙌 Your are Authenticate user" })
}

//update password
const update_password = async (req, res) => {
    try {
        const user_id = req.body.user_id;
        const password = req.body.password;

        //check userid exist ir not
        const data = await User.findOne({ _id: user_id });
        if (data) {
            const newPassword = await securePassword(password);
            const userData = await User.findByIdAndUpdate({ _id: user_id }, {
                $set: {
                    password: newPassword
                }
            })

            res.status(201).send({ success: true, "msg": "your password hasbeen updated" });
        } else {
            res.status(400).send({ succses: false, "msg": "user id Not found" })
        }

    } catch (error) {
        res.status(400).send(error, message)
    }
}

//forget password
const forget_password=async(req,res)=>{
    try{
        const email=req.body.email
       const userData=await User.findOne({email:email});
       if(userData){
       const randomString= randomstring.generate();
      const data=await User.updateOne({email:email},{$set:{token:randomString}});
      resetPasswordMail(userData.name,userData.email,randomString)
      
      res.status(200).send({success:true,msg:"please check your email"})

       }
       else{
        res.ststus(400).send({success:true,msg:"email not exixt"
        })

       }
        
    } catch(error){
        res.ststus(400).send({success:false,msg:error.message
        })
    }

}

const home = (req, res) => {
    res.send("hello world")
}
module.exports = {
    register_user,
    user_login,
    test,
    update_password,
    forget_password,
    home
}