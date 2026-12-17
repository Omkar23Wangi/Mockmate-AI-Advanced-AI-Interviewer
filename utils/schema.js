import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";

export const mockinterview=pgTable('mockInterview',
{
    id:serial('id').primaryKey(),
    jsonMockResp:text('jsonMockResp').notNull(),
    jobPosition:varchar('jobPosition').notNull(),
    jobDesc:varchar('jobDesc').notNull(),
    jobExperience:varchar('jobExperience').notNull(),
    createdBy:varchar('createdBy').notNull(),
    createdAt:varchar('createdAt').notNull(),
    mockId:varchar('mockId').notNull()

}
)

export const UserAnswer=pgTable('userAnswer',{
    id:serial('id').primaryKey(),
    mockIdRef:varchar('mockId').notNull(),
    question:varchar('question').notNull(),
    userAnswer:text('userAnswer'),
    rating:varchar('rating'),
    feedback:text('feedback'),
    improvmentArea:text('improvmentArea'),
    correctAnswer:text('correctAnswer'), 
    userEmail:varchar('userEmail'),
    createdAt:varchar('createdAt')
})