# Database design

MongoDB collections for the Agentic Teaching Assistant. Each section is the agreed field
design; matching Mongoose models live in `backend/models/`.

## User Schema

| Field     | Type   | Constraints            | Notes                                        |
|-----------|--------|------------------------|----------------------------------------------|
| name      | String | required               | Student/admin display name                   |
| email     | String | required, unique       | Login identifier                             |
| password  | String | required               | bcrypt hash, never stored as plain text      |
| role      | String | enum: `student`, `admin` | Controls access to admin features          |
| createdAt | Date   | —                      | Document creation timestamp                  |
| updatedAt | Date   | —                      | Last modification timestamp                  |

## Topic Schema

| Field       | Type    | Constraints                | Notes                                   |
|-------------|---------|----------------------------|-----------------------------------------|
| title       | String  | required                   | Topic display title                     |
| description | String  | —                          | Short summary shown on topic cards      |
| category    | String  | enum: `Programming`, `DSA` | Main course division                    |
| order       | Number  | —                          | Manual display ordering                 |
| isPublished | Boolean | default: `true`            | Hidden from students while `false`      |
| createdAt   | Date    | —                          | Document creation timestamp             |

## Lesson Schema

| Field      | Type     | Constraints                        | Notes                                  |
|------------|----------|------------------------------------|----------------------------------------|
| title      | String   | required                           | Lesson display title                   |
| content    | String   | required                           | Lesson body (markdown-supported text)  |
| topicId    | ObjectId | ref: `Topic`                       | Owning topic; lessons belong to one topic |
| order      | Number   | —                                  | Display order within the topic         |
| difficulty | String   | enum: `Easy`, `Medium`, `Hard`     | Student-facing difficulty label        |
| createdAt  | Date     | —                                  | Document creation timestamp            |

## Problem Schema

| Field          | Type                | Constraints                    | Notes                                            |
|----------------|---------------------|--------------------------------|--------------------------------------------------|
| title          | String              | required                       | Problem display title                            |
| description    | String              | required                       | Task statement shown to the student              |
| difficulty     | String              | enum: `Easy`, `Medium`, `Hard` | Same vocabulary as Lesson.difficulty             |
| category       | String              | enum: `Programming`, `DSA`     | Same vocabulary as Topic.category                |
| starterCode    | String              | —                              | Pre-filled code in the editor (Module 77)        |
| testCases      | Array of objects    | —                              | Each object: `{ input, expectedOutput }`         |
| expectedOutput | String              | —                              | See ambiguity note below (CSV task 141)          |
| topicId        | ObjectId            | ref: `Topic`, optional         | Problems may exist without a topic               |
| createdAt      | Date                | —                              | Document creation timestamp                      |

> **Open question (CSV wording):** Task 140 makes `testCases` an array of objects while task 141
> adds a separate top-level `expectedOutput` string. Grading logic (Modules 34/95) normally uses
> per-test-case expected outputs, i.e. `{input, expectedOutput}` objects inside `testCases`.
> The top-level `expectedOutput` is documented per the CSV; confirm before Module 18 which one the
> checker should read (recommended: the per-case field inside `testCases`).

## Submission Schema

| Field       | Type     | Constraints                                 | Notes                                       |
|-------------|----------|---------------------------------------------|---------------------------------------------|
| userId      | ObjectId | ref: `User`                                 | Student who submitted                       |
| problemId   | ObjectId | ref: `Problem`                              | Problem being attempted                     |
| code        | String   | required                                    | Submitted source code (from Module 78)      |
| language    | String   | default: `javascript`                       | Editor language; Python/C++ later if added   |
| status      | String   | enum: `pending`, `passed`, `failed`         | Set by the checker (Module 95/96)            |
| feedback    | String   | —                                           | AI/automatic feedback shown after grading    |
| submittedAt | Date     | —                                           | Submission timestamp                         |

> Implementation note (Module 19, 2026-10-26): the CSV module 19 task list omits `submittedAt`
> and requires only `timestamps`. `Submission.js` therefore uses `createdAt` as the submission
> timestamp; add a dedicated `submittedAt` field only if explicitly requested.

## Progress Schema

One document per (user, topic) pair tracking how far a student has advanced.

| Field           | Type               | Constraints          | Notes                                            |
|-----------------|--------------------|----------------------|--------------------------------------------------|
| userId          | ObjectId           | ref: `User`          | Student this progress row belongs to             |
| topicId         | ObjectId           | ref: `Topic`         | Topic being tracked                              |
| completedLessons| Array of ObjectIds | —                    | Lesson `_id`s the student finished               |
| solvedProblems  | Array of ObjectIds | —                    | Problem `_id`s the student solved                |
| lastAccessed    | Date               | —                    | Last time the student opened this topic          |
| percentComplete | Number             | default: `0`           | Derived: recomputed whenever the arrays change   |

## ChatMessage Schema

| Field        | Type     | Constraints                | Notes                                              |
|--------------|----------|----------------------------|----------------------------------------------------|
| userId       | ObjectId | ref: `User`                | Student who owns this conversation line          |
| role         | String   | enum: `user`, `assistant`  | Matches LLM chat roles; `assistant` = AI reply     |
| content      | String   | required                   | Message text                                       |
| relatedTopic | String   | optional                   | Free-text topic hint for context (not an ObjectId) |
| createdAt    | Date     | —                          | Message timestamp                                  |
