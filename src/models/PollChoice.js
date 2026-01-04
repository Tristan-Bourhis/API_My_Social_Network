const mongoose = require('mongoose');

const pollChoiceSchema = new mongoose.Schema(
  {
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'PollQuestion', required: true },
    label: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PollChoice', pollChoiceSchema);
