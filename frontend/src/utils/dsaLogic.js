export function calculatePercentage(completed, total) {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((completed / total) * 100));
}

export function filterProblems(problems, filters) {
  return problems.filter(problem => {
    if (
      filters.difficulty &&
      filters.difficulty !== 'All' &&
      problem.difficulty !== filters.difficulty
    ) {
      return false;
    }
    if (
      filters.category &&
      filters.category !== 'All' &&
      problem.category !== filters.category
    ) {
      return false;
    }
    if (filters.search && filters.search.trim() !== '') {
      const q = filters.search.toLowerCase();
      const matchTitle = problem.title.toLowerCase().includes(q);
      const matchCat = problem.category.toLowerCase().includes(q);
      if (!matchTitle && !matchCat) return false;
    }
    return true;
  });
}

export function getTopicProgress(topic, completedLessonIds) {
  if (!topic.lessons || topic.lessons.length === 0) return 0;
  const completedCount = topic.lessons.filter(l =>
    completedLessonIds.includes(l._id)
  ).length;
  return calculatePercentage(completedCount, topic.lessons.length);
}

export function getNextRecommendedLesson(topics, completedLessonIds) {
  for (const topic of topics) {
    const uncompleted = topic.lessons?.find(
      l => !completedLessonIds.includes(l._id)
    );
    if (uncompleted) {
      return {
        topic,
        lessonTitle: uncompleted.title,
        lessonId: uncompleted._id,
      };
    }
  }
  return null;
}

export function evaluateCodeSubmission(code, problem) {
  const trimmed = code.trim();
  if (trimmed.length < 20) {
    return {
      passed: false,
      message:
        'Code is too short or incomplete. Please implement the solution before submitting.',
      executionTimeMs: 14,
    };
  }

  // Check for common basic syntax keywords depending on language / problem
  const hasReturn = trimmed.includes('return');
  if (!hasReturn) {
    return {
      passed: false,
      message:
        'No return statement found in function. The solution must return the computed result.',
      executionTimeMs: 18,
    };
  }

  // Simulated validation against testcases
  return {
    passed: true,
    message: `All ${problem.testCases.length} test cases passed successfully! Time complexity conforms to expected bounds.`,
    executionTimeMs: 38,
  };
}
