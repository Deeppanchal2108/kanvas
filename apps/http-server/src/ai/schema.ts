import { z } from "zod";
import { ShapeSchema } from "./shape";



const VisibleBoundsSchema = z.object({
    minX: z.number(),
    minY: z.number(),
    maxX: z.number(),
    maxY: z.number(),
    width: z.number(),
    height: z.number(),
});
export const ViewportSchema = z.object({
    centerX: z.number(),
    centerY: z.number(),
    scale: z.number(),
    visibleBounds: VisibleBoundsSchema,
});


export const AgentInputSchema = z.object({
    userMessage: z.string(),
    chatHistory: z.array(
        z.object({
            role: z.enum(["user", "assistant"]),
            content: z.string(),
        })
    ),
    viewport: ViewportSchema,
    existingShapes: z.array(ShapeSchema),
    recentActions: z.array(z.any()).optional(),
});



export const AgentOutputSchema = z.object({
    chatResponse: z.string(),
    actions: z.array(
        z.object({
            // Preprocess to ensure it's lowercase and trimmed
            op: z.preprocess(
                (val) => String(val).toLowerCase().trim(),
                z.enum(["insert", "update", "delete"])
            ),
            shape: z.any().optional(),
            shapeId: z.number().optional(),
        })
    ),
});
