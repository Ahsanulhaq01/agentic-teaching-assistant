import React, { createContext, useContext, useState, useEffect } from 'react';
import axiosInstance, { setAccessToken } from './../api/axiosInstances';
import { INITIAL_CHAT_MESSAGES } from '../data/initialData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const userId = user?._id || user?.id;

  // Backend data states
  const [topics, setTopics] = useState([]);
  const [problems, setProblems] = useState([]);
  const [lessons, setLessons] = useState([]);

  // Loading state
  const [loading, setLoading] = useState(true);

  const [completedLessonIds, setCompletedLessonIds] = useState(() => {
    const saved = localStorage.getItem('agentic_completed_lessons');
    return saved ? JSON.parse(saved) : [];
  });

  const [solvedProblemIds, setSolvedProblemIds] = useState(() => {
    const saved = localStorage.getItem('agentic_solved_problems');
    return saved ? JSON.parse(saved) : [];
  });

  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT_MESSAGES);

  // Track whose chat history is currently loaded.
  const [loadedChatUserId, setLoadedChatUserId] = useState(null);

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
    if (!userId || loadedChatUserId !== userId) return;

    const storageKey = `agentic_chat_messages_${userId}`;

    localStorage.setItem(storageKey, JSON.stringify(chatMessages));
  }, [chatMessages, userId, loadedChatUserId]);

  // Restore the user's session when the application starts.

  useEffect(() => {
    const restoreSession = async () => {
      try {
        // Step 1: Get a new access token using the refresh cookie.
        const refreshResponse = await axiosInstance.post('/auth/refresh');

        const { accessToken } = refreshResponse.data.data;

        // Step 2: Store the new access token in memory.
        setAccessToken(accessToken);

        // Step 3: Fetch the authenticated user.
        const userResponse = await axiosInstance.get('/auth/me');

        // Step 4: Update global user state.
        setUser(userResponse.data.data);
      } catch (error) {
        setAccessToken(null);
        setUser(null);

        console.log(
          'Session restoration failed:',
          error.response?.data?.message || error.message
        );
      } finally {
        setAuthLoading(false);
      }
    };

    restoreSession();
  }, []);

  useEffect(() => {
    if (!userId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setChatMessages(INITIAL_CHAT_MESSAGES);
      setLoadedChatUserId(null);
      return;
    }

    const storageKey = `agentic_chat_messages_${userId}`;

    const savedMessages = localStorage.getItem(storageKey);

    if (savedMessages) {
      setChatMessages(JSON.parse(savedMessages));
    } else {
      setChatMessages(INITIAL_CHAT_MESSAGES);
    }

    setLoadedChatUserId(userId);
  }, [userId]);

  // Fetch topics, lessons and problems from backend
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);

        const requests = [
          { name: 'Topics', url: '/topics' },
          { name: 'Lessons', url: '/lessons' },
          { name: 'Problems', url: '/problems' },
        ];

        const results = await Promise.all(
          requests.map(async request => {
            try {
              const response = await axiosInstance.get(request.url);

              console.log(`${request.name} API: Success`);

              return response;
            } catch (error) {
              console.error(`${request.name} API: Failed`, {
                message: error.message,
                code: error.code,
                status: error.response?.status,
                response: error.response?.data,
              });

              throw error;
            }
          })
        );

        setTopics(results[0].data.data);
        setLessons(results[1].data.data);
        setProblems(results[2].data.data);
      } catch (error) {
        console.error('Fetch Application Data Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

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

  const sendChatMessage = async text => {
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

    try {
      const response = await axiosInstance.post('/agent/chat', {
        message: text,
        history: [],
      });

      const aiResponse = response.data.data.reply;

      const aiResponseText =
        typeof aiResponse === 'string'
          ? aiResponse
          : aiResponse.response || aiResponse.answer || aiResponse.message;

      if (!aiResponseText) {
        throw new Error('Invalid AI response received from backend.');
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
          'Can you explain this more simply?',
        ],
      };

      setChatMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error('AI Chat Error:', error);

      const errorMsg = {
        id: `msg-error-${Date.now()}`,
        sender: 'ai',
        text:
          error.response?.data?.message ||
          error.message ||
          'Unable to connect to the AI assistant. Please try again.',
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setChatMessages(prev => [...prev, errorMsg]);
    }
  };

  const addTopic = async newTopicData => {
    try {
      const response = await axiosInstance.post('/topics', {
        title: newTopicData.title,
        description: newTopicData.description,
        category: newTopicData.category,
        order: newTopicData.order,
        isPublished: newTopicData.isPublished,
      });

      const createdTopic = response.data.data;

      setTopics(prev => [...prev, createdTopic]);

      return createdTopic;
    } catch (error) {
      console.error('Add Topic Error:', error);
      throw error;
    }
  };

  const deleteTopic = async topicId => {
    try {
      await axiosInstance.delete(`/topics/${topicId}`);

      setTopics(prev =>
        prev.filter(topic => topic._id !== topicId && topic.id !== topicId)
      );
    } catch (error) {
      console.error('Delete Topic Error:', error);
      throw error;
    }
  };

  const addProblem = async newProbData => {
    try {
      const response = await axiosInstance.post('/problems', {
        title: newProbData.title,
        description: newProbData.description,
        difficulty: newProbData.difficulty,
        category: newProbData.category,
        starterCode: newProbData.starterCode,
      });

      const createdProblem = response.data.data;

      setProblems(prev => [...prev, createdProblem]);

      return createdProblem;
    } catch (error) {
      console.error('Add Problem Error:', error);
      throw error;
    }
  };

  const deleteProblem = async problemId => {
    try {
      await axiosInstance.delete(`/problems/${problemId}`);

      setProblems(prev =>
        prev.filter(
          problem => problem._id !== problemId && problem._id !== problemId
        )
      );
    } catch (error) {
      console.error('Delete Problem Error:', error);
      throw error;
    }
  };

  const toggleRole = () => {
    setUser(prev => ({
      ...prev,
      role: prev?.role === 'student' ? 'admin' : 'student',
    }));
  };

  const logout = async () => {
    try {
      await axiosInstance.post('/auth/logout');
      return true;
    } catch (error) {
      console.error('Logout Error:', error);
      return false;
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        authLoading,
        logout,
        topics,
        problems,
        lessons,
        loading,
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
