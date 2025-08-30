import chatModel from "../models/chat.model.js";

const chatCreater = async (tittle, id)=>{
    const chat = await chatModel.create({tittle, user: id});
    return chat;
}

export default chatCreater;