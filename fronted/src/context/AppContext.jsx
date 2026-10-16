import React, { createContext, useContext, useState, useEffect } from 'react';
// import { Topic, Problem, ChatMessage, UserProfile } from '../types/index';
import {
  INITIAL_TOPICS,
  INITIAL_PROBLEMS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_USER,
} from '../data/initialData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('agentic_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [topics, setTopics] = useState(() => {
    const saved = localStorage.getItem('agentic_topics');
    return saved ? JSON.parse(saved) : INITIAL_TOPICS;
  });

  const [problems, setProblems] = useState(() => {
    const saved = localStorage.getItem('agentic_problems');
    return saved ? JSON.parse(saved) : INITIAL_PROBLEMS;
  });

  const [completedLessonIds, setCompletedLessonIds] = useState(() => {
    const saved = localStorage.getItem('agentic_completed_lessons');
    return saved ? JSON.parse(saved) : ['lesson-py-1', 'lesson-dsa-arr-1'];
  });

  const [solvedProblemIds, setSolvedProblemIds] = useState(() => {
    const saved = localStorage.getItem('agentic_solved_problems');
    return saved ? JSON.parse(saved) : ['prob-1'];
  });

  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem('agentic_chat_messages');
    return saved ? JSON.parse(saved) : INITIAL_CHAT_MESSAGES;
  });

  // Persist state updates
  useEffect(() => {
    localStorage.setItem('agentic_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('agentic_topics', JSON.stringify(topics));
  }, [topics]);

  useEffect(() => {
    localStorage.setItem('agentic_problems', JSON.stringify(problems));
  }, [problems]);

  useEffect(() => {
    localStorage.setItem(
      'agentic_completed_lessons',
      JSON.stringify(completedLessonIds)
    );
  }, [completedLessonIds]);

  useEffect(() => {
    localStorage.setItem(
      'agentic_solved_problems',
      JSON.stringify(solvedProblemIds)
    );
  }, [solvedProblemIds]);

  useEffect(() => {
    localStorage.setItem('agentic_chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  const markLessonComplete = lessonId => {
    setCompletedLessonIds(prev => {
      if (!prev.includes(lessonId)) {
        return [...prev, lessonId];
      }
      return prev;
    });
  };

  const markProblemSolved = problemId => {
    setSolvedProblemIds(prev => {
      if (!prev.includes(problemId)) {
        return [...prev, problemId];
      }
      return prev;
    });
  };

  const sendChatMessage = text => {
    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setChatMessages(prev => [...prev, userMsg]);

    // Generate responsive simulated AI feedback
    setTimeout(() => {
      let aiResponseText = `That is an insightful question regarding Programming and DSA. In this domain, keeping memory overhead minimal and reasoning about worst-case asymptotic upper bounds is crucial.`;
      const q = text.toLowerCase();

      if (q.includes('pointer') || q.includes('two pointer')) {
        aiResponseText = `**Two Pointers Explanation:**\nThe two-pointer paradigm traverses a linear structure (like a sorted array or linked list) from opposing directions or at differential velocities (fast/slow).\n\n- **Time Complexity:** $O(N)$ amortized because every index is visited at most a constant number of times.\n- **Space Complexity:** $O(1)$ auxiliary memory.\n\nAlways ensure the invariant is strictly maintained before moving a pointer!`;
      } else if (q.includes('dynamic programming') || q.includes('dp')) {
        aiResponseText = `**Dynamic Programming (DP) Core Principles:**\n1. **Optimal Substructure:** The optimal solution can be formulated from optimal solutions to subproblems.\n2. **Overlapping Subproblems:** The same subproblems are solved multiple times in a naive recursive formulation.\n\nUse **Memoization** (top-down with cache) for natural recursive implementation or **Tabulation** (bottom-up table) when space optimization is desired.`;
      } else if (
        q.includes('graph') ||
        q.includes('dijkstra') ||
        q.includes('bfs')
      ) {
        aiResponseText = `**Graph Traversals Overview:**\n- **BFS (Breadth-First Search):** Explores neighbors level by level using a FIFO queue. It computes the shortest path in unweighted graphs in $O(V + E)$ time.\n- **DFS (Depth-First Search):** Explores as deep as possible along each branch before backtracking using a stack or recursion.\n- **Dijkstra's Algorithm:** Uses a priority queue (min-heap) to solve Single-Source Shortest Path on non-negative weighted graphs in $O((V + E) \\log V)$ time.`;
      } else if (
        q.includes('hash') ||
        q.includes('map') ||
        q.includes('collision')
      ) {
        aiResponseText = `**Hash Maps & Collision Resolution:**\nA Hash Map maps arbitrary keys to bucket indices using a deterministic hash function ($O(1)$ expected lookup).\n- **Separate Chaining:** Each bucket maintains a linked list or red-black tree (e.g. Java 8+ HashMap).\n- **Open Addressing:** Probing sequentially (linear) or via quadratic offsets to locate the next free bucket in contiguous memory.`;
      } else if (
        q.includes('stack') ||
        q.includes('heap') ||
        q.includes('memory')
      ) {
        aiResponseText = `**Stack vs Heap Memory:**\n- **Stack:** LIFO structure managed by the CPU/compiler. Stack frame allocation is instantaneous ($O(1)$ pointer bump), but capacity is limited (risk of stack overflow).\n- **Heap:** Dynamic runtime memory pool for objects with flexible lifecycles. Requires allocator accounting and explicit deallocation (or GC), making it slower than stack allocation.`;
      }

      const aiMsg = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        suggestions: [
          'Can you show a code example?',
          'What are the common edge cases?',
          'How would this scale under large constraints?',
        ],
      };
      setChatMessages(prev => [...prev, aiMsg]);
    }, 600);
  };

  const addTopic = newTopicData => {
    const newTopic = {
      ...newTopicData,
      id: `topic-${Date.now()}`,
      lessons: [
        {
          id: `lesson-${Date.now()}-1`,
          topicId: `topic-${Date.now()}`,
          title: `Introduction to ${newTopicData.title}`,
          order: 1,
          durationMinutes: 15,
          summary: `Core principles and practical foundation of ${newTopicData.title}.`,
          content: [
            `Welcome to ${newTopicData.title}. This lesson covers the fundamental concepts, memory representations, and problem-solving strategies essential to mastering this topic.`,
            `Review the structural constraints and follow along with the code implementations.`,
          ],
          codeSample: `// Starter code for ${newTopicData.title}\nconsole.log("Mastering ${newTopicData.title}");`,
          keyTakeaways: [
            'Understand foundational abstractions and memory representations.',
            'Practice standard algorithmic edge cases.',
            'Analyze time and space complexity trade-offs.',
          ],
        },
      ],
    };
    setTopics(prev => [...prev, newTopic]);
  };

  const deleteTopic = topicId => {
    setTopics(prev => prev.filter(t => t.id !== topicId));
  };

  const addProblem = newProbData => {
    const newProb = {
      ...newProbData,
      id: `prob-${Date.now()}`,
      hints: [
        'Analyze the problem constraints to determine the target time complexity.',
        'Consider whether a hash table or two pointers can optimize the brute force.',
      ],
      steps: [
        'Initialize appropriate data structures.',
        'Iterate through the input while maintaining optimal state.',
        'Return the computed result conforming to constraints.',
      ],
      testCases: [
        { input: 'Sample Input 1', expectedOutput: 'Sample Output 1' },
        { input: 'Sample Input 2', expectedOutput: 'Sample Output 2' },
      ],
    };
    setProblems(prev => [...prev, newProb]);
  };

  const deleteProblem = problemId => {
    setProblems(prev => prev.filter(p => p.id !== problemId));
  };

  const toggleRole = () => {
    setUser(prev => ({
      ...prev,
      role: prev.role === 'student' ? 'admin' : 'student',
    }));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        topics,
        problems,
        completedLessonIds,
        solvedProblemIds,
        chatMessages,
        markLessonComplete,
        markProblemSolved,
        sendChatMessage,
        addTopic,
        deleteTopic,
        addProblem,
        deleteProblem,
        toggleRole,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
