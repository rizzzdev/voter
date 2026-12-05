-- CreateTable
CREATE TABLE "debate_question_categories" (
    "id" TEXT NOT NULL,
    "election_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "created_by" TEXT,
    "updated_by" TEXT,
    "deleted_by" TEXT,

    CONSTRAINT "debate_question_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "debate_questions" (
    "id" TEXT NOT NULL,
    "category_id" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "is_used" BOOLEAN NOT NULL DEFAULT false,
    "used_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "created_by" TEXT,
    "updated_by" TEXT,
    "deleted_by" TEXT,

    CONSTRAINT "debate_questions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_debate_question_categories_election_deleted_at" ON "debate_question_categories"("election_id", "deleted_at");

-- CreateIndex
CREATE INDEX "idx_debate_questions_category_used_deleted_at" ON "debate_questions"("category_id", "is_used", "deleted_at");

-- AddForeignKey
ALTER TABLE "debate_question_categories" ADD CONSTRAINT "debate_question_categories_election_id_fkey" FOREIGN KEY ("election_id") REFERENCES "elections"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "debate_questions" ADD CONSTRAINT "debate_questions_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "debate_question_categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;
