import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
  rate: Number,
  count: Number
}, { _id: false });

const productSchema = new mongoose.Schema({
  title: String,
  price: Number,
  description: String,
  category: String,
  image: String,
  rating: ratingSchema
});

const ProductModel = mongoose.model('Product', productSchema);
export default ProductModel;
