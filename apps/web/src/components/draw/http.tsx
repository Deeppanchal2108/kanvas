import axios from "axios"
import api from "@/lib/api";
import { nanoid } from "nanoid";

export async function getExistingShape(roomId: string, sharedKey: string) {
    
    try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/user/chat/${roomId}?sharedKey=${sharedKey}`, {
            withCredentials: true
        });
        // console.log("Response data:", response.data);
        const messages = response.data.messages;

        const shapes = messages.map((x: { message: string; id: number }) => {
            const messageId = x.id;
            const messageData = JSON.parse(x.message);
            const newData = { ...messageData, id: messageId };
            return newData;
        });

        return shapes;
    } catch (error) {
        // console.log("Error fetching existing shapes:", error);
        return [];
    }
}