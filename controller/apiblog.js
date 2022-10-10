const express=require('express');
const BlogApi=require('../model/admin/post')


const allBlog=async(req,res)=>{
    try{
     const Blogdta= await BlogApi.find()
     res.status(200).json({status:'success',data:Blogdta})
    }catch(error){
        res.status(404).json({message:error.message})
    }

}

module.exports=({
    allBlog,
})
