import mongoose from 'mongoose';
const schema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true }, name: { type: String, required: true }, description: String, verificationStatus: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }, reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } }, { timestamps: true });
export default mongoose.model('Organization', schema);
