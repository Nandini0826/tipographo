import express from "express"
import { addproduct, listproducts, removeproduct, singleproduct} from "../controllers/productController.js"
import upload from "../middleware/multer.js";
import adminauth from "../middleware/adminauth.js";
import auth from "../middleware/auth.js"

const productRouter = express.Router();

productRouter.post('/add',adminauth,upload.fields([{name:'image1', maxCount:1}]), addproduct);
productRouter.post('/remove', removeproduct);
productRouter.post('/single', adminauth, singleproduct);
productRouter.get('/list', listproducts);

export default productRouter