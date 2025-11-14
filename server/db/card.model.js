import mongoose from "mongoose";

const { Schema } = mongoose;

const CardSchema = new Schema({
  name: String,
  url: {
    type: String,
    unique: true,
  },
  id: {
    type: Number,
    unique: true,
  },
  created: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Card", CardSchema);
