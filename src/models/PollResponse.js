const mongoose = require('mongoose');

const pollResponseSchema = new mongoose.Schema(
  {
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'PollQuestion', required: true },
    participantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    choiceId: { type: mongoose.Schema.Types.ObjectId, ref: 'PollChoice', required: true },
  },
  { timestamps: true }
);

pollResponseSchema.index({ questionId: 1, participantId: 1 }, { unique: true });

module.exports = mongoose.model('PollResponse', pollResponseSchema);
