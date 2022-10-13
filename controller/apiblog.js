const express=require('express');
const BlogApi=require('../model/admin/post');
const Category=require('../model/admin/category')


const allBlog=async(req,res)=>{
    try{
     const Blogdta= await BlogApi.find()
     res.status(200).json({status:'success',data:Blogdta})
    }catch(error){
        res.status(404).json({message:error.message})
    }

}

const category=async(req,res)=>{
    try{
       const data=await Category.find()
    .populate('post') // multiple path names in one requires mongoose >= 3.6
    .exec(function(err, usersDocuments) {
        // handle err
        // usersDocuments formatted as desired
        console.log(usersDocuments);
    });
    console.log(data);
    }catch(error){
        res.status(400).json({msg:error.message})
    }
}
module.exports=({
    allBlog,
    category,
})
