import mongoose from 'mongoose';
const schema = new mongoose.Schema({ volunteer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, activity: { type: mongoose.Schema.Types.ObjectId, ref: 'Activity', required: true }, points: { type: Number, required: true }, reason: { type: String, required: true } }, { timestamps: true });
schema.index({ volunteer: 1, activity: 1 }, { unique: true });
export default mongoose.model('PointsHistory', schema);
