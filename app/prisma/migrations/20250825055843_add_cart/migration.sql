-- CreateTable
CREATE TABLE "cart" (
    "id" SERIAL NOT NULL,
    "itemId" INTEGER NOT NULL DEFAULT 12,
    "amount" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "cart_pkey" PRIMARY KEY ("id")
);
