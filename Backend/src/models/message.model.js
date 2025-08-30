import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  convertionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chat",
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  content:{
    type: String,
    required: true,
  },
  role:{
    type: String,
    enum: ["user","model"],
    default: "user"
  }
},{timestamps: true});

const messageModel = mongoose.model("message", messageSchema);

export default messageModel;