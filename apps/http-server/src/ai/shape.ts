import { z } from "zod";

export const RectSchema = z.object({
    type: z.literal("rect"),
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
    id: z.number().optional(),
});

export const ElipSchema = z.object({
    type: z.literal("elip"),
    centerX: z.number(),
    centerY: z.number(),
    radiusX: z.number(),
    radiusY: z.number(),
    id: z.number().optional(),
});

export const LineSchema = z.object({
    type: z.literal("line"),
    startX: z.number(),
    startY: z.number(),
    endX: z.number(),
    endY: z.number(),
    id: z.number().optional(),
});

export const PencilSchema = z.object({
    type: z.literal("pencil"),
    pencilCoords: z.array(
        z.object({
            x: z.number(),
            y: z.number(),
        })
    ),
    id: z.number().optional(),
});

export const TextSchema = z.object({
    type: z.literal("text"),
    x: z.number(),
    y: z.number(),
    content: z.string(),
    width: z.number(),
    nol: z.number(),
    id: z.number().optional(),
});

export const ShapeSchema = z.discriminatedUnion("type", [
    RectSchema,
    ElipSchema,
    LineSchema,
    PencilSchema,
    TextSchema,
]);
