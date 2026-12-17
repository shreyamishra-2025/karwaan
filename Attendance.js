import mongoose from 'mongoose';
const schema = new mongoose.Schema({ activity: { type: mongoose.Schema.Types.ObjectId, ref: 'Activity', required: true }, volunteer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, verifiedAt: { type: Date, default: Date.now }, hours: { type: Number, required: true, min: 0 }, pointsAwarded: { type: Boolean, default: false } });
schema.index({ activity: 1, volunteer: 1 }, { unique: true });
export default mongoose.model('Attendance', schema);
