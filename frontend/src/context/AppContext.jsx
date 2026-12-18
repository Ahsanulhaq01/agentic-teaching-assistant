import React, { createContext, useContext, useState, useEffect } from 'react';
import axiosInstance from './../api/axiosInstances';
import { INITIAL_CHAT_MESSAGES, INITIAL_USER } from '../data/initialData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('agentic_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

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

  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem('agentic_chat_messages');
    return saved ? JSON.parse(saved) : INITIAL_CHAT_MESSAGES;
  });

  // Persist state updates
  useEffect(() => {
    localStorage.setItem('agentic_user', JSON.stringify(user));
  }, [user]);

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

  // Fetch topics, lessons and problems from backend
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);

        const [topicsResponse, lessonsResponse, problemsResponse] =
          await Promise.all([
            axiosInstance.get('/topics'),
            axiosInstance.get('/lessons'),
            axiosInstance.get('/problems'),
          ]);

        setTopics(topicsResponse.data.data);
        setLessons(lessonsResponse.data.data);
        setProblems(problemsResponse.data.data);
      } catch (error) {
        console.error(
          'Fetch Application Data Error:',
          error.response?.data || error.message
        );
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
