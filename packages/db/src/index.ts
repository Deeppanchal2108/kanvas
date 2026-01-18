import { PrismaClient, type Room, type StarredRoom } from "@prisma/client";

export const prisma = new PrismaClient();

export type { Room, StarredRoom };