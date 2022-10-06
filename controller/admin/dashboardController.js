const express=require('express')
const CategoryModel=require('../../model/admin/category')

const dahboard=(req,res)=>{
    res.render('admin/index');
}
const category=(req,res)=>{
    CategoryModel.find((error,data)=>{
        if(!error){
            res.render('admin/category',{
                           displaydata:data
                         }) 
        }

    })
   
}
const category_add=(req,res)=>{
    res.render('admin/add_category');
}
const category_post=async(req,res)=>{
   //console.log(req.body);
   const category = await new CategoryModel({
    category: req.body.category
})
category.save();
res.redirect('/admin/category');

}

module.exports=({
    dahboard,
    category,
    category_add,
    category_post,
})