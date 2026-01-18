-- AlterTable
ALTER TABLE "User" ADD COLUMN     "geminiKeyAddedAt" TIMESTAMP(3),
ADD COLUMN     "geminiKeyEncrypted" TEXT,
ADD COLUMN     "geminiKeyLast4" TEXT;
