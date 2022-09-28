const Product=require('../model/productModel')


const storeProduct=async(req,res)=>{
   try{
    var arrImage=[];
    for(let i=0;i<req.files.length;i++){
        arrImage[i]=req.files[i].filename;
    }

   const product= new Product({
    vendor_id:req.body.vendor_id,
    store_id:req.body.store_id,
    name:req.body.name,
    price:req.body.price,
    discount:req.body.discount,
    category_id:req.body.category_id,
    subcategory_id:req.body.subcategory_id,
    image:arrImage
   });
   const productData=await product.save()
   res.ststus(200).send({success:true,msg:"save data successfully",data:productData})
   }catch(error){
    res.ststus(400).send({success:false,msg:error.message})
   } 
 
}

module.exports=({
    storeProduct
})