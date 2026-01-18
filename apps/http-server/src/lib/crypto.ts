import * as crypto from "crypto"

const SECRET = process.env.ENCRYPTION_SECRET || "dev-secret-change-me"

const secretKey = crypto
    .createHash("sha256")
    .update(SECRET)
    .digest() 

export function encrypt(text: string): string {
    const iv = crypto.randomBytes(16) // 16 bytes for AES-CBC
    const cipher = crypto.createCipheriv("aes-256-cbc", secretKey, iv)

    const encrypted = Buffer.concat([
        cipher.update(text, "utf8"),
        cipher.final(),
    ])

    // iv:encrypted
    return `${iv.toString("hex")}:${encrypted.toString("hex")}`
}

export function decrypt(encryptedData: string): string {
    const [ivHex, encryptedHex] = encryptedData.split(":")

    if (!ivHex || !encryptedHex) {
        throw new Error("Invalid encrypted payload")
    }

    const iv = Buffer.from(ivHex, "hex")
    const encryptedText = Buffer.from(encryptedHex, "hex")

    const decipher = crypto.createDecipheriv("aes-256-cbc", secretKey, iv)

    const decrypted = Buffer.concat([
        decipher.update(encryptedText),
        decipher.final(),
    ])

    return decrypted.toString("utf8")
}



// const originalText = 'Hello, World!';
// const encryptedText = encrypt(originalText);
// const decryptedText = decrypt(encryptedText);

// console.log('Original Text:', originalText);
// console.log('Encrypted Text:', encryptedText);
// console.log('Decrypted Text:', decryptedText);

