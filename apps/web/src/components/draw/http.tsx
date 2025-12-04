import axios from "axios"

export async function getExistingShape(roomId: string, sharedKey: string) {
    
    try {
        const response = await axios.get(" http://localhost:3001/api/user/chat/1?sharedKey=1l6nd5f5n526a4y4", {
            headers: { Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ZDIyMWY1YS05OTJhLTQ0NDAtYTM3Ni04NTBiZDRjNmZlZjQiLCJpYXQiOjE3NjQ4NjEyNTMsImV4cCI6MTc2NTQ2NjA1M30.CrLo-gBzpV2jq7vtJEY9-0s6RCzQE-YWSg9nNyfXagE"}` }
        });
        console.log("Response data:", response.data);
        const messages = response.data.messages;

        const shapes = messages.map((x: { message: string; id: number }) => {
            const messageId = x.id;
            const messageData = JSON.parse(x.message);
            const newData = { ...messageData, id: messageId };
            return newData;
        });

        return shapes;
    } catch (error) {
        console.log("Error fetching existing shapes:", error);
        return [];
    }
}