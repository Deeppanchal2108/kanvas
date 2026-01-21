import express from 'express';


import jwt from "jsonwebtoken"
// import {JWT_SECRET} from '@repo/backend-common/config';
import middleware from './middleware';
import helmet from 'helmet';
import bcrypt from "bcrypt"
import { Request } from 'express';
import { prisma } from '@repo/db/client';
import { UserSchema, SignInSchema, CreateRoomSchema } from '@repo/common/types';
import cors from 'cors'
import cookieParser from "cookie-parser";
import upload from './lib/upload';
import { runCanvasAgent } from './ai/llm';
import { testGeminiKey } from './ai/test-api';
import { encrypt, decrypt } from './lib/crypto';
import { AgentError } from './ai/llm';

import dotenv from "dotenv"
dotenv.config()


import passport from "passport"
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

const JWT_SECRET = process.env.JWT_SECRET;
const app = express();
app.use(express.json());
app.use(helmet());
// const allowedOrigins = [
//     "http://localhost:3000",
//     process.env.FRONTEND_BASE_URL,
// ].filter(Boolean) as string[];

app.use(
    cors({
        origin: ["https://kanvas.website", "http://localhost:3000"]
,
        credentials: true,
           allowedHeaders: ["Content-Type", "Authorization"],
    })
);


app.use(cookieParser());

app.use(passport.initialize());


const isProd = process.env.COOKIE === "prod";

const cookieConfig = {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax" as const,
    // partitioned: true,  
    path: "/",
    maxAge: 1000 * 60 * 60 * 24 * 4,
    domain: ".kanvas.website", 
};



function generateRandomSecureString(length: number): string {
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    return Array.from(array, (byte) => byte.toString(36))
        .join("")
        .substring(0, length);
}

interface AuthRequest extends Request {
    userId?: string;
}
app.get("/", (req, res) => {
    res.send("Hello World!");
});

//signup route
app.post('/api/auth/signup', async (req, res) => {

    const result = UserSchema.safeParse(req.body);
    if (!result.success) {
        const errors = result.error.issues[0]?.message || "Invalid input";
        return res.status(400).json({ message: errors })
    }

    try {

        const { email, password, name } = result.data;
        // if user already exists


        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (user) {
            return res.status(400).json({ message: "User already exists Go to login" })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name
            }
        })

        if (!newUser) {
            return res.status(500).json({ message: "Failed to create user" })
        }
        return res.status(200).json({ message: "User created successfully" })

    } catch (error) {
        // console.log("error :", error)
        return res.status(500).json({ message: "Internal server error" })
    }


})

//login route
app.post('/api/auth/login', async (req, res) => {


    const result = SignInSchema.safeParse(req.body);
    if (!result.success) {
        const errorrs = result.error?.issues[0]?.message || "Invalid input";
        return res.status(400).json({ message: errorrs })
    }
    try {

        //checking if user exists and password matches
        const { email } = result.data;
        const user = await prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                email: true,
                name: true,
                password: true,
                googleId: true
            },
        });

        if (!user) {
            return res.status(400).json({ message: "User doesn't exist" })
        }

        if (user.googleId) {
            return res.status(400).json({
                message: "Use Google Sign-In",
            });
        }

        const isPasswordValid = await bcrypt.compare(
            result.data.password,
            user.password!,
        );


        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid email or password" })
        }

        const userId = user.id
        // const accessToken = jwt.sign(
        //     { userId },
        //     JWT_SECRET,
        //     { expiresIn: "15m" }
        // );


        const token = jwt.sign(
            { userId },
            JWT_SECRET!,
            { expiresIn: "4d" }
        );

        // const hashedRt = await bcrypt.hash(refreshToken, 10);

        // await prisma.user.update({
        //     where: { id: userId },
        //     data: { refreshToken: hashedRt } 
        // });

        res.status(200).cookie("_secure", token, cookieConfig).json({ message: "Login successfull ", name: user.name })
    } catch (error) {

        return res.status(500).json({ message: "Internal server error" })
    }

})



app.get(
    "/api/auth/google",
    passport.authenticate("google", { scope: ["profile", "email"] }),
);



passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            callbackURL: `${process.env.API_BASE_URL}/auth/google/return`
            ,
            scope: ["profile", "email"],
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                // Check if user exists in database
                const userEmail = profile.emails && profile.emails[0]?.value;

                if (!userEmail) {
                    return done(new Error("No email found in Google profile"), undefined);
                }

                let user = await prisma.user.findUnique({
                    where: {
                        email: userEmail,
                    },
                });

                if (!user) {
                    // Create new user if they don't exist
                    user = await prisma.user.create({
                        data: {
                            email: userEmail,
                            name: profile.displayName || "Google User",
                            password: await bcrypt.hash(
                                Math.random().toString(36).slice(-10),
                                10,
                            ),
                            googleId: profile.id,
                        },
                    });
                } else if (!user.googleId) {
                    // If user exists but doesn't have googleId, update their record
                    user = await prisma.user.update({
                        where: { id: user.id },
                        data: { googleId: profile.id },
                    });
                }

                return done(null, {
                    id: user.id,
                    email: user.email,

                });
            } catch (error) {
                return done(error, undefined);
            }
        },
    ),
);


app.get(
    "/auth/google/return",
    (req, res, next) => {
        if (req.query.error) {
            return res.redirect(`${process.env.FRONTEND_BASE_URL}/sign-in`);
        }
        passport.authenticate("google", {
            session: false,
            failureRedirect: `${process.env.FRONTEND_BASE_URL}/sign-in`,
        })(req, res, next);
    },
    (req, res) => {
        try {
            const user = req.user as { id: string; email: string; };
            const token = jwt.sign(
                { userId: user.id },
                JWT_SECRET!,
                { expiresIn: "4d" }
            );


            res.cookie("_secure", token, cookieConfig);



            res.redirect(`${process.env.FRONTEND_BASE_URL}/dashboard`);
        } catch (error) {
            res.redirect(`${process.env.FRONTEND_BASE_URL}/signin`);
        }
    },
);





// app.post('/api/auth/refresh', async (req, res) => {
//     const refreshToken = req.cookies._secure;
//     if (!refreshToken) return res.status(401).json({ message: "No refresh token" });


//     try {
//         const payload = jwt.verify(refreshToken, JWT_SECRET);


//         if (typeof payload !== "object" || !payload.userId) {
//             return res.status(401).json({ message: "Invalid refresh token" });
//         }


//         const user = await prisma.user.findUnique({
//             where: { id: payload.userId }
//         });

//         if (!user || !user.refreshToken) {
//             return res.status(401).json({ message: "Invalid refresh token" });
//         }

//         const valid = await bcrypt.compare(refreshToken, user.refreshToken);


//         if (!valid) return res.status(401).json({ message: "Invalid refresh token" });



//         const newAccessToken = jwt.sign(
//             { userId: user.id },
//             JWT_SECRET,
//             { expiresIn: "15m" }
//         );

//         return res.json({ accessToken: newAccessToken , message : "Refresh access token successfull", name : user.name });

//     } catch (e) {
//         return res.status(401).json({ message: "Invalid refresh token" });
//     }

// })



app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("_secure", cookieConfig);

    return res.status(200).json({
        message: "Logged out successfully",
    });
});

//create room route
app.post("/api/user/room", middleware, async (req, res) => {
    const authreq = req as AuthRequest;
    const result = CreateRoomSchema.safeParse(req.body);
    if (!result.success) {

        const errors = result.error.issues[0]?.message || "Invalid input";
        return res.status(400).json({ message: errors })
    }
    try {
        const { name } = result.data;
        const userId = authreq.userId!;

        const room = await prisma.room.create({
            data: {

                slug: name,
                adminId: userId,
                key: generateRandomSecureString(16)
            }
            , select: {
                id: true,
                slug: true,
                sharedType: true,
                createdAt: true,
                updatedAt: true,
                key: true
            }
        })
        return res.status(200).json({ message: "Room created successfully", room: room })
    }
    catch (error) {
        // console.log(error)
        return res.status(500).json({ message: "Internal server error" })
    }


})

// get chat messages of a room
app.get("/api/user/chat/:roomId", middleware, async (req, res) => {

    // console.log("in chat api",req.params.roomId, req.query.sharedKey)
    const roomId = Number(req.params.roomId);

    const authreq = req as AuthRequest;
    const sharedKey = req.query.sharedKey;

    try {

        const room = await prisma.room.findUnique({
            where: {
                id: roomId
            }, select: {
                adminId: true,
                sharedType: true,
                key: true
            }
        })

        if (!room) {
            return res.status(400).json({
                message: "Room doesnot exists"
            })
        }

        if ((sharedKey === room.key && room.sharedType === "public") || room.adminId === authreq.userId) {

            const messages = await prisma.event.findMany({
                where: {
                    roomId: roomId
                },
                orderBy: {
                    createdAt: "asc",
                },
                select: {
                    id: true,
                    message: true,
                },
                take: 2000,
            })
            res.status(200).json({ messages });
        }
        else {
            res.status(403).json({ message: "Unauthorized Access!" });
        }

    } catch (error) {
        // console.log("in chat error ", error)
        res.status(500).json({ message: "Internal Server Error!" });
    }
})

// get rooms of user
app.get("/api/user/rooms", middleware, async (req, res) => {
    const authreq = req as AuthRequest
    const userId = authreq.userId
    // console.log("USer id :", userId)
    try {
        const rooms = await prisma.room.findMany({
            where: {
                adminId: userId
            },
            select: {
                sharedType: true,
                id: true,
                slug: true,
                createdAt: true,
                updatedAt: true,
                imageUrl: true,
                star: true,
                key: true
            }
        })
        type RoomResult = typeof rooms[number];

        // console.log("rooms :", rooms)
        const roomsWithStarred = rooms.map((room: RoomResult) => ({
            id: room.id,
            slug: room.slug,
            sharedType: room.sharedType,
            createdAt: room.createdAt,
            updatedAt: room.updatedAt,
            key: room.key,
            imageUrl: room.imageUrl,
            isStarred: !!room.star,
        }))

        return res.status(200).json({ rooms: roomsWithStarred })

    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error!" });
    }
})

//change visibility
app.get("/api/user/room/:roomId/toggle-visibility", middleware, async (req, res) => {
    const authreq = req as AuthRequest;
    const userId = authreq.userId!;
    const roomId = Number(req.params.roomId);
    try {
        const room = await prisma.room.findUnique({
            where: {
                id: roomId,
            }
        });
        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }
        if (room.adminId !== userId) {
            return res.status(403).json({ message: "You are not authorized to change the visibility of this room" });
        }
        const newVisibility = room.sharedType === "public" ? "private" : "public";
        await prisma.room.update({
            where: {
                id: roomId
            },
            data: {
                sharedType: newVisibility
            }
        });
        return res.status(200).json({ message: "Visibility toggled successfully", sharedType: newVisibility });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal Server Error!" });
    }
});

//get room info
app.get('/api/user/room/:roomId', middleware, async (req, res) => {
    const authreq = req as AuthRequest;
    const userId = authreq.userId!;

    // console.log("ROom id is gettign in :",req.params)
    const roomId = Number(req.params.roomId);


    if (!req.params.roomId || Number.isNaN(roomId)) {
        return res.status(400).json({ message: "Invalid roomId" });
    }

    try {
        const room = await prisma.room.findUnique({
            where: {
                id: roomId
            }

        });
        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }

        return res.status(200).json({ room });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal Server Error!" });
    }
});

//join room route

app.post("/api/user/join-room", middleware, async (req, res) => {
    const authreq = req as AuthRequest
    const userId = authreq.userId!
    const sharedKey = req.query.sharedKey as string

    try {
        const room = await prisma.room.findFirst({
            where: {
                key: sharedKey,
            },
            select: {
                id: true,
                sharedType: true,
                adminId: true,
                key: true,
                slug: true,
            },
        })

        if (!room) {
            return res.status(404).json({ message: "Room not found" })
        }

        if (room.sharedType === "private" && room.adminId !== userId) {
            return res.status(403).json({
                message: "You are not allowed to join this private room",
            })
        }

        return res.status(200).json({
            message: "Room joined successfully",
            room,
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal Server Error!" })
    }
})




// Star a room
app.post("/api/user/rooms/:roomId/star", middleware, async (req, res) => {
    const authreq = req as AuthRequest;
    const userId = authreq.userId!;
    const roomId = Number(req.params.roomId);

    try {
        const room = await prisma.room.findUnique({
            where: { id: roomId }
        });

        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }


        const existingStar = await prisma.starredRoom.findUnique({
            where: { roomId }
        });

        if (existingStar) {
            return res.status(400).json({ message: "Room already starred" });
        }


        await prisma.starredRoom.create({
            data: {
                userId,
                roomId,
            },
        });

        return res.status(200).json({ message: "Room starred successfully" });
    } catch (error) {
        console.error("Error starring room:", error);
        return res.status(500).json({ message: "Internal Server Error!" });
    }
});

app.delete("/api/user/rooms/:roomId/star", middleware, async (req, res) => {
    const authreq = req as AuthRequest;
    const userId = authreq.userId!;
    const roomId = Number(req.params.roomId);

    try {
        const existingStar = await prisma.starredRoom.findUnique({
            where: { roomId }
        });

        if (!existingStar) {
            return res.status(404).json({ message: "Star not found" });
        }

        if (existingStar.userId !== userId) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        await prisma.starredRoom.delete({
            where: { roomId },
        });

        return res.status(200).json({ message: "Room unstarred successfully" });
    } catch (error) {
        console.error("Error unstarring room:", error);
        return res.status(500).json({ message: "Internal Server Error!" });
    }
});

app.get("/api/user/starred-rooms", middleware, async (req, res) => {
    const authreq = req as AuthRequest;
    const userId = authreq.userId!;

    try {
        const starredRooms = await prisma.starredRoom.findMany({
            where: { userId },
            include: {
                room: {
                    select: {
                        id: true,
                        slug: true,
                        sharedType: true,
                        createdAt: true,
                        updatedAt: true,
                        key: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        type StarredRoomResult = typeof starredRooms[number];

        const rooms = starredRooms.map((sr: StarredRoomResult) => ({
            ...sr.room,
            isStarred: true
        }));

        return res.status(200).json({ rooms });
    } catch (error) {
        console.error("Error fetching starred rooms:", error);
        return res.status(500).json({ message: "Internal Server Error!" });
    }
});


app.post("/api/ai", middleware, async (req, res) => {

    const authreq = req as AuthRequest;
    const userId = authreq.userId!;
    try {
        const output = await runCanvasAgent(req.body, userId);
        res.status(200).json(output);
    } catch (err: any) {
        console.error(err);

        if (err instanceof AgentError) {
            return res.status(200).json({
                chatResponse: err.message,
                actions: [],
                errorCode: err.code,
            });
        }

        return res.status(200).json({
            chatResponse: "Something went wrong while processing your request.",
            actions: [],
            errorCode: "UNKNOWN_ERROR",
        });
    }
});



app.delete("/api/user/room/:roomId", middleware, async (req, res) => {
    const authreq = req as AuthRequest
    const userId = authreq.userId!
    const roomId = Number(req.params.roomId)

    if (isNaN(roomId)) {
        return res.status(400).json({ message: "Invalid room id" })
    }

    try {
        const room = await prisma.room.delete({
            where: {
                id: roomId,
                adminId: userId,
            },
        })

        return res.status(200).json({
            message: "Room deleted successfully",
            room,
        })
    } catch (error: any) {


        console.error("Error deleting room:", error)
        return res.status(500).json({ message: "Internal Server Error!" })
    }
})

app.patch("/api/user/room/:roomId", middleware, async (req, res) => {
    const authreq = req as AuthRequest
    const userId = authreq.userId!
    const roomId = Number(req.params.roomId)

    const { slug, imageUrl } = req.body

    if (isNaN(roomId)) {
        return res.status(400).json({ message: "Invalid room id" })
    }

    if (!slug && !imageUrl) {
        return res.status(400).json({
            message: "Nothing to update",
        })
    }

    if (slug && (typeof slug !== "string" || !slug.trim())) {
        return res.status(400).json({
            message: "Room name is invalid",
        })
    }

    if (imageUrl && typeof imageUrl !== "string") {
        return res.status(400).json({
            message: "Invalid thumbnail URL",
        })
    }

    try {
        const room = await prisma.room.update({
            where: {
                id: roomId,
                adminId: userId,
            },
            data: {
                ...(slug && { slug: slug.trim() }),
                ...(imageUrl && { imageUrl }),
            },
        })

        return res.status(200).json({
            message: "Room updated successfully",
            room,
        })
    } catch (error: any) {


        console.error("Error updating room:", error)
        return res.status(500).json({ message: "Internal Server Error!" })
    }
})


app.post(
    "/api/upload",
    upload.single("file"),
    async (req, res) => {
        try {
            const file = req.file as any

            return res.status(200).json({
                secure_url: file.path,
                public_id: file.filename,
            })
        } catch (error) {
            console.error("Upload error:", error)
            return res.status(500).json({ message: "Upload failed" })
        }
    }
)



app.post("/api/user/gemini/key", middleware, async (req, res) => {
    const userId = (req as AuthRequest).userId!
    const { apiKey } = req.body

    if (!apiKey || typeof apiKey !== "string") {
        return res.status(400).json({ message: "Invalid API key" })
    }

    try {

        await testGeminiKey(apiKey)


        const encrypted = encrypt(apiKey)
        const last4 = apiKey.slice(-4)


        await prisma.user.update({
            where: { id: userId },
            data: {
                geminiKeyEncrypted: encrypted,
                geminiKeyLast4: last4,
                geminiKeyAddedAt: new Date(),
            },
        })

        return res.status(200).json({ success: true })
    } catch (err: any) {
        return res.status(err.status ?? 500).json({
            message: err.message ?? "Failed to save API key",
        })
    }
})

app.get("/api/user/gemini/status", middleware, async (req, res) => {
    const userId = (req as AuthRequest).userId!

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            geminiKeyEncrypted: true,
            geminiKeyLast4: true,
        },
    })


    if (!user?.geminiKeyEncrypted) {
        return res.json({
            hasKey: false,
            status: "missing",
        })
    }

    try {
        await testGeminiKey(decrypt(user.geminiKeyEncrypted))



        return res.json({
            hasKey: true,
            last4: user.geminiKeyLast4,
            status: "ok",
        })
    } catch (err: any) {
        return res.json({
            hasKey: true,
            last4: user.geminiKeyLast4,
            status: err.code ?? "error",
        })
    }
})


app.delete("/api/user/gemini/key", middleware, async (req, res) => {
    const userId = (req as AuthRequest).userId!

    try {
        await prisma.user.update({
            where: { id: userId },
            data: {
                geminiKeyEncrypted: null,
                geminiKeyLast4: null,
                geminiKeyAddedAt: null,
            },
        })

        return res.json({ success: true })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Failed to delete Gemini API key",
        })
    }
})



app.listen(3001, () => {
    console.log('HTTP server is running on http://localhost:3001');
});




