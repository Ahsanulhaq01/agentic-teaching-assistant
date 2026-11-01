import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import Lesson from './../models/lesson.model.js';
import Topic from './../models/topic.model.js';
import { fileURLToPath } from 'url';
import { DB_NAME } from '../constants.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, '../.env'),
});

const lessonsByTopic = {
  'Variables and Data Types': [
    {
      title: 'Naming and Storing Values',
      content:
        'A variable is a name bound to a value, so the program can refer to that value later instead of repeating it. ' +
        'Choose names that say what the value means, and give each variable the smallest job you can. ' +
        'Once a variable holds something, every later read of that name gives you the same value until you assign it again.',
      difficulty: 'Easy',
    },
    {
      title: 'Types and What They Allow',
      content:
        'Each value has a type, and the type decides which operations make sense: numbers add, text joins end to end. ' +
        'The common primitives are number, string, boolean and the special values null and undefined. ' +
        'Mixing types is where bugs start, because the same symbol can mean addition in one case and joining in another.',
      difficulty: 'Easy',
    },
  ],
  'Control Flow': [
    {
      title: 'Choosing with Conditionals',
      content:
        'An if statement runs a block only when its condition evaluates to true, and else covers the remaining case. ' +
        'Conditions are usually comparisons, and they combine with and, or and not. ' +
        'Keep each branch small: if a branch starts needing its own comments, it probably wants to be a separate function.',
      difficulty: 'Easy',
    },
    {
      title: 'Repeating with Loops',
      content:
        'A loop runs the same block many times, and it needs three things: where to start, when to stop, and how to move forward. ' +
        'Get the stopping condition wrong and you either skip the block entirely or never leave it. ' +
        'A for loop suits a known number of passes; a while loop suits repeating until some condition becomes true.',
      difficulty: 'Medium',
    },
  ],
  Functions: [
    {
      title: 'Calling and Returning',
      content:
        'A function packages a computation behind a name. You pass arguments in and get exactly one value back with return. ' +
        'If a function has no return statement, the caller receives undefined. ' +
        'Returning a result instead of printing it lets other code reuse the same function in places you did not anticipate.',
      difficulty: 'Easy',
    },
    {
      title: 'Scope and Parameters',
      content:
        'Parameters are local names inside the function, and they do not leak out to the caller. ' +
        'A name used inside a function is looked up in the innermost place it exists, then outward. ' +
        'Declaring the same name twice in one scope, or relying on a variable defined somewhere else, is what makes code hard to follow.',
      difficulty: 'Medium',
    },
  ],
  'Arrays and Strings': [
    {
      title: 'Indexing and Length',
      content:
        'An array holds values at positions called indexes, counted from zero, so the last index is always length minus one. ' +
        'Reading past that boundary gives undefined rather than an error, which is why off-by-one mistakes show up as strange values much later. ' +
        'Strings behave the same way character by character, but they cannot be changed in place.',
      difficulty: 'Easy',
    },
    {
      title: 'Walking Through a Collection',
      content:
        'Most work on an array is one pass over it: look at each element, decide something, collect a result. ' +
        'Accumulate into a running total or a growing array, and keep the update inside the loop. ' +
        'Because strings are immutable, "changing" one means building a new string as you go.',
      difficulty: 'Medium',
    },
  ],
  'Objects and Classes': [
    {
      title: 'Properties and Methods',
      content:
        'An object groups related data under named keys, and a function stored under a key is called a method. ' +
        'Reach a property by name with dot notation, or with brackets when the name is only known at runtime. ' +
        'A missing property reads as undefined, so check before assuming a key is there.',
      difficulty: 'Easy',
    },
    {
      title: 'Classes and Instances',
      content:
        'A class is a blueprint: the constructor sets up each instance, and the methods are shared by all of them. ' +
        'Every instance gets its own copy of the data but uses the same method definitions. ' +
        'Write a class when several objects need the same shape and the same operations on it.',
      difficulty: 'Medium',
    },
  ],
  'Complexity Analysis': [
    {
      title: 'Counting Work as Input Grows',
      content:
        'Big-O describes how the amount of work scales as the input gets larger, ignoring constant factors. ' +
        'A single pass over n items is linear; a nested pass over the same items is quadratic. ' +
        'The point is comparison: for large inputs, the shape of the curve matters far more than the speed of the machine.',
      difficulty: 'Medium',
    },
    {
      title: 'Best, Worst and Average Case',
      content:
        'The same algorithm can take different times depending on the input it is handed. ' +
        'Worst case is the upper bound you can plan around, while average case describes typical input, and the two can differ a lot. ' +
        'When you choose between two algorithms, say which case you are comparing.',
      difficulty: 'Medium',
    },
  ],
  Recursion: [
    {
      title: 'Base Case and Recursive Case',
      content:
        'A recursive function solves a smaller version of the same problem and calls itself to do it. ' +
        'It needs a base case that returns without another call, otherwise the calls stack up until the program runs out of room. ' +
        'Check the base case first, then make sure each call moves genuinely closer to it.',
      difficulty: 'Easy',
    },
    {
      title: 'The Call Stack and Tracing',
      content:
        'Each call waits for the one below it to finish, so results come back in reverse order of the calls. ' +
        'To trace recursion, write the calls going down, then fill in the returned values coming back up. ' +
        'Deep recursion on large inputs costs memory, which is when an iterative version is the better choice.',
      difficulty: 'Hard',
    },
  ],
  'Searching and Sorting': [
    {
      title: 'Linear and Binary Search',
      content:
        'Linear search checks items one after another and works on any collection, sorted or not. ' +
        'Binary search halves what is left to check each step, but it can only run on something already in order. ' +
        'That trade-off is the whole point: sorting costs work up front, and fast repeated lookups are what you get back.',
      difficulty: 'Easy',
    },
    {
      title: 'Sorting by Comparing Adjacent Items',
      content:
        'A simple sort repeatedly compares neighbouring items and swaps them when they are out of order, pushing larger values toward the end pass by pass. ' +
        'It is easy to write and needs no extra memory, but every pass looks at nearly the whole array, so it is quadratic. ' +
        'Use it to learn how sorting works; use a built-in sort when the data matters.',
      difficulty: 'Medium',
    },
  ],
  'Linked Data Structures': [
    {
      title: 'Linked Lists',
      content:
        'A linked list stores each item in a node that also points at the next node, so the items do not sit side by side in memory. ' +
        'Adding or removing at a known position is cheap because only a pointer changes, but finding that position means walking from the start. ' +
        'Losing the head pointer is losing the list, so update pointers carefully and in the right order.',
      difficulty: 'Medium',
    },
    {
      title: 'Stacks and Queues',
      content:
        'A stack adds and removes from the same end, so the most recent item comes out first. ' +
        'A queue adds at the back and removes from the front, so the oldest item comes out first. ' +
        'Both are ordinary collections with a rule about which end you may touch, and that rule is what makes each one useful.',
      difficulty: 'Medium',
    },
  ],
  'Trees and Graphs': [
    {
      title: 'Binary Trees and Their Order',
      content:
        'A binary tree stores values in nodes with at most two children, so each path branches as it descends. ' +
        'Visiting a node before its children, between them, or after them gives three different orders over the same tree. ' +
        'A binary search tree keeps smaller values left and larger values right, which is what makes lookups quick.',
      difficulty: 'Medium',
    },
    {
      title: 'Graphs and Visited Tracking',
      content:
        'A graph is a set of nodes with connections between them, and those connections can lead back around in cycles. ' +
        'Traversal means following connections from a starting node until every reachable node has been seen. ' +
        'Without marking nodes as visited, a cycle sends the traversal around forever, so the visited set is part of the algorithm, not an optimisation.',
      difficulty: 'Hard',
    },
  ],
};

async function seedLesson() {
  await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
  console.log(`seeding lesson into ${mongoose.connection.name}`);

  const topics = await Topic.find({}).sort({ order: 1 });
  console.log(`'found ${topics.length} topics`);

  const lessons = [];
  for (const topic of topics) {
    const pair = lessonsByTopic[topic.title];

    if (!pair) {
      throw new Error(`no lesson content defined for topic "${topic.title}" --seed topics first`);
    }

    pair.forEach((lesson, index) => {
      lessons.push({ ...lesson, topicId: topic._id, order: index + 1 });
    });
  }

  const inserted = await Lesson.insertMany(lessons);
  console.log(`seeded lesson : ${inserted.length}`);

  await mongoose.connection.close();
}

seedLesson()
  .catch((error) => {
    console.log(`lesson seeding failed : ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.connection.close());
