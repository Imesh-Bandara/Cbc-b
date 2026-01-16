 
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({

    productId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    productName: {
        type: String,
        required: true,
        trim: true
    },
    altNames: [
        {
            type: String
        }
    ],

    images: {
        type: [String],
        default: []
    },
    
    price: {
        type: Number,
        required: true,
        min: 0
    },
    LastPrice: {
        type: Number,
        required: tru,
        min: 0
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    stock: {
        type: Number,
        required: true,
        min: 0
    },
    description: {
        type: String,
        trim: true
    },
});

const Product = mongoose.model('Product', productSchema);
export default Product;