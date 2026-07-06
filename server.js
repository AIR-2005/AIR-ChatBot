import { InferenceClient } from "@huggingface/inference";
import * as dotenv from 'dotenv';
import express from "express";
import cors from "cors";

dotenv.config();

// ChatBot Function
async function chatBot(userPrompt) {
    // Create client
    const client = new InferenceClient(process.env.HF_TOKEN);
    try{
        // Call AI
        const chat = await client.chatCompletion({
            model: "deepseek-ai/DeepSeek-V4-Flash:preferred",
            messages: [{
                role:"system",
                content: "You are a helpful chatbot named AIR-ChatBot."
            },
            {
                role:"user",
                content: userPrompt,
            },
            ],
        });
        console.log(chat.choices[0].message.content);
        return chat.choices[0].message.content;
    }
    catch(error){
        console.error(error);
        if(error.httpResponse?.body){
            console.error(JSON.stringify(error.httpResponse?.body));
        }
    }
}

// Initialize Express Server
const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());

// POST Request
app.post("/chat", async (req, res) => {
    try {
        const {userPrompt} = req.body;
        console.log("User Prompt Recieved! Waiting AI Response!");
        const aiRes = await chatBot(userPrompt);
        res.json({aiRes: aiRes});
    } 
    catch (error) {
        res.status(500).json({error: "Failed Response!"})
    }
})
// Listen to PORT
app.listen(PORT, () =>{ console.log(`Listening to http://localhost:${PORT}/`)})
