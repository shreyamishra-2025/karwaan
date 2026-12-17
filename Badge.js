import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name: { type: String, required: true, unique: true }, description: String, thresholdPoints: { type: Number, required: true } });
export default mongoose.model('Badge', schema);
