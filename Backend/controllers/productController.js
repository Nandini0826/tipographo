import { v2 as cloudinary } from "cloudinary"
import productModel from "../models/productmodel.js";
//add product
const addproduct = async (req, res) => {
  try {
    const { name, description, price, category, quantity } = req.body;
      
      const image1 = req.files.image1[0];
      
      const images = [image1].filter((item) => item !== undefined)
      let imageUrl = await Promise.all(
          images.map(async (item) => {
              let result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });
              return result.secure_url
          })
      )
      const productData = {
          name,
          description,
          price: Number(price),
          category,
          quantity: Number(quantity),
          image: imageUrl

      }
      console.log(productData);

      const product = new productModel(productData);
      await product.save();
      res.json({success: true, message: "Product Added"})
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
//list product
const listproducts = async (req, res) => {
    try {
        const products = await productModel.find({});
        res.json({success: true, products})
    }
    catch (error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
};
//remove product
const removeproduct = async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.body.id)
        res.json({success:true, message: "Product removed successfully" })
    }
    catch (error)
    {
     console.log(error)
        res.json({success: false, message:error.message })
    }
};
//single product info
const singleproduct = async (req, res) => {
    try {
        const { productId } = req.body
        const product = await productModel.findById(productId);
        res.json({success:true,product})
    }
    catch (error)
    {
     console.log(error)
        res.json({success: true, message: "Product removed successfully"})
    }
};



export { addproduct, listproducts, removeproduct, singleproduct, };
