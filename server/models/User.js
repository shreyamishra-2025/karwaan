import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name: { type: String, required: true, trim: true }, email: { type: String, required: true, unique: true, lowercase: true }, passwordHash: { type: String, required: true }, role: { type: String, enum: ['volunteer', 'organization', 'admin'], default: 'volunteer' }, status: { type: String, enum: ['active', 'suspended'], default: 'active' }, points: { type: Number, default: 0 }, contributionHours: { type: Number, default: 0 } }, { timestamps: true });
export default mongoose.model('User', schema);
