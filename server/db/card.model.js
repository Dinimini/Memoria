import mongoose from "mongoose";

const { Schema } = mongoose;

const CardSchema = new Schema({
  name: String,
  url: String,
  id: Number,
  created: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Card", CardSchema);
