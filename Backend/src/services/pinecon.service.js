// Import the Pinecone library
import { Pinecone } from "@pinecone-database/pinecone";

// Initialize a Pinecone client with your API key
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

// Create a dense index with integrated embedding
const aichatbot = pc.Index("ai-chat-bot");

async function createMemory({ vectors, metadata, messageId }) {
  await aichatbot.upsert([
    {
      id: messageId,
      values: vectors,
      metadata,
    },
  ]);
}

async function queryMessage({queryVector, limit = 5, metadata}){
    const data = await aichatbot.query({
        vector: queryVector,
        topK: limit,
        filter: metadata ? metadata : undefined,
        includeMetadata: true
    })

    return data.matches;
}

export {
    createMemory,
    queryMessage
}