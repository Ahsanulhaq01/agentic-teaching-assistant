import mongoose from 'mongoose';
import Topic from '../models/topic.model.js';
import dotenv from 'dotenv';
import { DB_NAME } from '../constants.js';
import path from 'path';

import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({
  path: path.resolve(__dirname, '../.env'),
});

const programmingTopics = [
  {
    title: 'Variables and Data Types',
    description:
      'Store values in variables and recognise the primitive types a program works with.',
    category: 'Programming',
    order: 1,
  },
  {
    title: 'Control Flow',
    description:
      'Direct execution with conditionals and loops, and reason about how many times a block runs.',
    category: 'Programming',
    order: 2,
  },
  {
    title: 'Functions',
    description: 'Package behaviour into reusable units, pass arguments, and return results.',
    category: 'Programming',
    order: 3,
  },
  {
    title: 'Arrays and Strings',
    description: 'Index into sequences, traverse them, and build new ones from their elements.',
    category: 'Programming',
    order: 4,
  },
  {
    title: 'Objects and Classes',
    description: 'Group state with behaviour, then reuse that shape through classes and instances.',
    category: 'Programming',
    order: 5,
  },
];

const dsaTopics = [
  {
    title: 'Complexity Analysis',
    description:
      'Describe how work grows with input size using Big-O, and compare candidate approaches.',
    category: 'DSA',
    order: 6,
  },
  {
    title: 'Recursion',
    description:
      'Define a problem in terms of a smaller version of itself, with a base case that stops the calls.',
    category: 'DSA',
    order: 7,
  },
  {
    title: 'Searching and Sorting',
    description:
      'Find values and order collections, and understand when each algorithm is the right choice.',
    category: 'DSA',
    order: 8,
  },
  {
    title: 'Linked Data Structures',
    description:
      'Use lists, stacks and queues whose elements point at one another instead of sitting at fixed indexes.',
    category: 'DSA',
    order: 9,
  },
  {
    title: 'Trees and Graphs',
    description:
      'Walk branching and connected structures, and track what has already been visited.',
    category: 'DSA',
    order: 10,
  },
];

async function seedTopics() {
  await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
  console.log(`seeding topics into ${mongoose.connection.name} ....`);

  await Topic.deleteMany({});
  console.log(`deleted existing topic`);

  const insertedTopic = await Topic.insertMany([...programmingTopics, ...dsaTopics]);

  console.log(`seeded topic : ${insertedTopic.length}`);

  await mongoose.connection.close();
}

seedTopics()
  .catch((error) => {
    console.error('Topic seeding failed', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.connection.close());
