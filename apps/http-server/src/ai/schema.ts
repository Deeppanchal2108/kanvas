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
        z.discriminatedUnion("op", [
            z.object({
                op: z.literal("insert"),
                shape: ShapeSchema,
            }),
            z.object({
                op: z.literal("update"),
                shapeId: z.number(),
                 shape: z.record(z.string(), z.any())
,
            }),
            z.object({
                op: z.literal("delete"),
                shapeId: z.number(),
            }),
        ])
    )

});
