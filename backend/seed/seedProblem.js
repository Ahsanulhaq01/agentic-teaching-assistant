import mongoose from 'mongoose';
import Problem from '../models/problem.model.js';
import dotenv from 'dotenv';
import path from 'path';
import Topic from './../models/topic.model.js';

import { fileURLToPath } from 'url';
import { DB_NAME } from '../constants.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const programmingProblems = [
  {
    title: 'Sum Two Numbers',
    description: 'Write a function sum(a, b) that returns the sum of the two numbers it is given.',
    difficulty: 'Easy',
    category: 'Programming',
    starterCode: 'function sum(a, b) {\n  // return the sum of a and b\n}\n',
    testCases: [
      { input: '2, 3', expectedOutput: '5' },
      { input: '-4, 10', expectedOutput: '6' },
      { input: '0, 0', expectedOutput: '0' },
    ],
  },
  {
    title: 'Reverse a String',
    description:
      'Write a function reverse(text) that returns the characters of text in the opposite order.',
    difficulty: 'Easy',
    category: 'Programming',
    starterCode: 'function reverse(text) {\n  // return text backwards\n}\n',
    testCases: [
      { input: "'hello'", expectedOutput: 'olleh' },
      { input: "'ab'", expectedOutput: 'ba' },
      { input: "''", expectedOutput: '' },
    ],
  },
  {
    title: 'Count the Vowels',
    description:
      'Write a function countVowels(text) that returns how many of a, e, i, o, u appear in text, ignoring case.',
    difficulty: 'Easy',
    category: 'Programming',
    starterCode: 'function countVowels(text) {\n  // return the number of vowels in text\n}\n',
    testCases: [
      { input: "'education'", expectedOutput: '5' },
      { input: "'rhythm'", expectedOutput: '0' },
      { input: "'AEIOU'", expectedOutput: '5' },
    ],
  },
];

const dsaProblems = [
  {
    title: 'Find the Largest Value',
    description:
      'Write a function largest(numbers) that takes an array of numbers and returns the biggest one, in a single pass.',
    difficulty: 'Easy',
    category: 'DSA',
    starterCode: 'function largest(numbers) {\n  // return the largest value in numbers\n}\n',
    testCases: [
      { input: '[3, 9, 1, 7]', expectedOutput: '9' },
      { input: '[-5, -2, -8]', expectedOutput: '-2' },
      { input: '[42]', expectedOutput: '42' },
    ],
  },
  {
    title: 'Linear Search Position',
    description:
      'Write a function indexOfValue(numbers, target) that returns the position of target in the array, or -1 when it is not there.',
    difficulty: 'Easy',
    category: 'DSA',
    starterCode:
      'function indexOfValue(numbers, target) {\n  // return the index of target, or -1\n}\n',
    testCases: [
      { input: '[10, 20, 30], 20', expectedOutput: '1' },
      { input: '[1, 2, 3], 99', expectedOutput: '-1' },
      { input: '[7], 7', expectedOutput: '0' },
    ],
  },
  {
    title: 'nth Fibonacci Number',
    description:
      'Write a function fib(n) that returns the nth Fibonacci number, where fib(0) is 0 and fib(1) is 1.',
    difficulty: 'Easy',
    category: 'DSA',
    starterCode: 'function fib(n) {\n  // 0, 1, 1, 2, 3, 5, ...\n}\n',
    testCases: [
      { input: '0', expectedOutput: '0' },
      { input: '6', expectedOutput: '8' },
      { input: '10', expectedOutput: '55' },
    ],
  },
];

async function seedProblem() {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);

    console.log(`Seeding problems into ${mongoose.connection.name}`);

    // 1. Find existing topics
    const programmingTopic = await Topic.findOne({
      category: 'Programming',
    });

    const dsaTopic = await Topic.findOne({
      category: 'DSA',
    });

    // 2. Check whether topics exist
    if (!programmingTopic || !dsaTopic) {
      throw new Error('Programming or DSA topic not found. Seed topics first.');
    }

    // 3. Assign topicId to Programming problems
    const programmingProblemsWithTopic = programmingProblems.map((problem) => ({
      ...problem,
      topicId: programmingTopic._id,
    }));

    // 4. Assign topicId to DSA problems
    const dsaProblemsWithTopic = dsaProblems.map((problem) => ({
      ...problem,
      topicId: dsaTopic._id,
    }));

    // 5. Insert all problems
    const allProblems = [...programmingProblemsWithTopic, ...dsaProblemsWithTopic];

    const inserted = await Problem.insertMany(allProblems);

    console.log(`Successfully seeded ${inserted.length} problems`);
  } finally {
    await mongoose.connection.close();
  }
}

seedProblem().catch((error) => {
  console.error(`Problem seeding failed: ${error.message}`);
  process.exitCode = 1;
});
