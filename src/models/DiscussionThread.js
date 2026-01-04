const mongoose = require('mongoose');

const threadSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },
    groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group' },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  },
  { timestamps: true }
);

threadSchema.pre('validate', function (next) {
  if ((this.groupId && this.eventId) || (!this.groupId && !this.eventId)) {
    return next(new Error('Thread must be linked to either groupId or eventId'));
  }
  return next();
});

module.exports = mongoose.model('DiscussionThread', threadSchema);
