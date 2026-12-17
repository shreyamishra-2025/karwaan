import mongoose from 'mongoose';
const schema = new mongoose.Schema({ activity: { type: mongoose.Schema.Types.ObjectId, ref: 'Activity', required: true }, volunteer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, status: { type: String, enum: ['registered', 'cancelled'], default: 'registered' } }, { timestamps: true });
schema.index({ activity: 1, volunteer: 1 }, { unique: true });
export default mongoose.model('Registration', schema);
