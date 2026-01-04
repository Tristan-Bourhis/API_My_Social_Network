const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    iconUrl: { type: String, trim: true },
    coverPhotoUrl: { type: String, trim: true },
    type: { type: String, required: true, enum: ['public', 'private', 'secret'] },
    allowMemberPosts: { type: Boolean, default: true },
    allowMemberEvents: { type: Boolean, default: false },
    admins: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Group', groupSchema);
