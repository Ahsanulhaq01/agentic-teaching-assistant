import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePercentage,
  filterProblems,
  getTopicProgress,
  evaluateCodeSubmission,
} from './dsaLogic.js';

test('calculatePercentage computes rounded integers safely', () => {
  assert.equal(calculatePercentage(0, 10), 0);
  assert.equal(calculatePercentage(3, 10), 30);
  assert.equal(calculatePercentage(1, 3), 33);
  assert.equal(calculatePercentage(5, 5), 100);
  assert.equal(calculatePercentage(10, 0), 0);
});

test('filterProblems filters by difficulty, category and search term', () => {
  const dummyProblems = [
    {
      id: 'p1',
      title: 'Two Sum',
      slug: 'two-sum',
      difficulty: 'Easy',
      category: 'Arrays',
      description: 'Find two indices',
      examples: [],
      constraints: [],
      starterCode: { python: '', javascript: '', cpp: '' },
      hints: [],
      steps: [],
      testCases: [{ input: '[2,7,11,15], 9', expectedOutput: '[0, 1]' }],
    },
    {
      id: 'p2',
      title: 'Reverse Linked List',
      slug: 'reverse-linked-list',
      difficulty: 'Easy',
      category: 'Linked Lists',
      description: 'Reverse list',
      examples: [],
      constraints: [],
      starterCode: { python: '', javascript: '', cpp: '' },
      hints: [],
      steps: [],
      testCases: [],
    },
    {
      id: 'p3',
      title: 'Coin Change',
      slug: 'coin-change',
      difficulty: 'Medium',
      category: 'Dynamic Programming',
      description: 'Fewest coins',
      examples: [],
      constraints: [],
      starterCode: { python: '', javascript: '', cpp: '' },
      hints: [],
      steps: [],
      testCases: [],
    },
  ];

  const filteredByDiff = filterProblems(dummyProblems, {
    difficulty: 'Medium',
  });
  assert.equal(filteredByDiff.length, 1);
  assert.equal(filteredByDiff[0].id, 'p3');

  const filteredByCat = filterProblems(dummyProblems, { category: 'Arrays' });
  assert.equal(filteredByCat.length, 1);
  assert.equal(filteredByCat[0].id, 'p1');

  const filteredBySearch = filterProblems(dummyProblems, { search: 'sum' });
  assert.equal(filteredBySearch.length, 1);
  assert.equal(filteredBySearch[0].id, 'p1');
});

test('getTopicProgress computes correct percentage for completed lessons', () => {
  const dummyTopic = {
    id: 't1',
    title: 'Python Basics',
    description: 'Intro to Python',
    category: 'Programming',
    icon: 'code',
    level: 'Beginner',
    lessons: [
      {
        id: 'l1',
        topicId: 't1',
        title: 'Vars',
        order: 1,
        durationMinutes: 10,
        summary: '',
        content: [],
        keyTakeaways: [],
      },
      {
        id: 'l2',
        topicId: 't1',
        title: 'Flow',
        order: 2,
        durationMinutes: 15,
        summary: '',
        content: [],
        keyTakeaways: [],
      },
    ],
  };

  assert.equal(getTopicProgress(dummyTopic, []), 0);
  assert.equal(getTopicProgress(dummyTopic, ['l1']), 50);
  assert.equal(getTopicProgress(dummyTopic, ['l1', 'l2']), 100);
});

test('evaluateCodeSubmission rejects incomplete code and accepts valid return', () => {
  const dummyProblem = {
    id: 'p1',
    title: 'Two Sum',
    slug: 'two-sum',
    difficulty: 'Easy',
    category: 'Arrays',
    description: '',
    examples: [],
    constraints: [],
    starterCode: { python: '', javascript: '', cpp: '' },
    hints: [],
    steps: [],
    testCases: [{ input: '1', expectedOutput: '1' }],
  };

  const shortResult = evaluateCodeSubmission('pass', dummyProblem);
  assert.equal(shortResult.passed, false);

  const noReturnResult = evaluateCodeSubmission(
    'def twoSum(nums, target):\n    a = 10\n    b = 20',
    dummyProblem
  );
  assert.equal(noReturnResult.passed, false);

  const goodResult = evaluateCodeSubmission(
    'def twoSum(nums, target):\n    return [0, 1]',
    dummyProblem
  );
  assert.equal(goodResult.passed, true);
});
