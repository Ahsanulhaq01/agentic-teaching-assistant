import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { evaluateCodeSubmission } from '../utils/dsaLogic';
import axiosInstance from '../api/axiosInstances';

export const ProblemDetailPage = () => {
  const { problemId } = useParams();
  const { problems, solvedProblemIds, markProblemSolved } = useApp();

  const problem = problems.find(p => p._id === problemId) || problems[0];

  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(problem?.starterCode.python || '');
  const [hintIndex, setHintIndex] = useState(0);
  const [aiResponses, setAiResponses] = useState([
    {
      type: 'chat',
      title: 'Agentic TA Assistant Ready',
      text: `Hello! I am monitoring your approach to "${problem?.title}". You can write your solution on the left, or click "Get Hint", "Get Steps", or "Get Feedback" whenever you need algorithmic guidance.`,
    },
  ]);

  const [runResult, setRunResult] = useState({ status: 'idle', message: '' });
  const [input, setInput] = useState('');

  // Update starter code when language changes
  const handleLanguageChange = newLang => {
    setLanguage(newLang);
    setCode(problem.starterCode[newLang]);
  };

  const handleResetCode = () => {
    setCode(problem.starterCode[language]);
    setRunResult({ status: 'idle', message: '' });
  };

  const handleGetHint = async () => {
    if (!problem) return;

    try {
      const response = await axiosInstance.post('/agent/hint', {
        problem: problem.description,
        student_code: code,
      });

      const hint = response.data.data.hint;

      const hintNum = hintIndex + 1;
      setHintIndex(prev => prev + 1);

      setAiResponses(prev => [
        ...prev,
        {
          type: 'hint',
          title: `Progressive Hint #${hintNum}`,
          text: typeof hint === 'string' ? hint : JSON.stringify(hint, null, 2),
        },
      ]);
    } catch (error) {
      console.error('AI Hint Error:', error);

      setAiResponses(prev => [
        ...prev,
        {
          type: 'hint',
          title: 'Hint Generation Error',
          text:
            error.response?.data?.message ||
            'Unable to generate a hint. Please try again.',
        },
      ]);
    }
  };

  const handleGetSteps = async () => {
    if (!problem || !code.trim()) return;

    try {
      const response = await axiosInstance.post('/agent/steps', {
        problem: problem.description,
        code: code,
      });

      const steps = response.data.data.steps;

      setAiResponses(prev => [
        ...prev,
        {
          type: 'steps',
          title: 'Algorithmic Execution Steps',
          text:
            typeof steps === 'string' ? steps : JSON.stringify(steps, null, 2),
        },
      ]);
    } catch (error) {
      console.error('AI Steps Error:', error);

      setAiResponses(prev => [
        ...prev,
        {
          type: 'steps',
          title: 'Steps Generation Error',
          text:
            error.response?.data?.message ||
            'Unable to generate algorithmic steps. Please try again.',
        },
      ]);
    }
  };
  const handleGetFeedback = async () => {
    if (!code.trim()) {
      return;
    }

    try {
      const response = await axiosInstance.post('/agent/feedback', {
        problem: problem.description,
        code: code,
      });

      const feedback = response.data.data.feedback;

      setAiResponses(prev => [
        ...prev,
        {
          type: 'feedback',
          title: 'AI Code Analysis & Complexity Feedback',
          text:
            typeof feedback === 'string'
              ? feedback
              : JSON.stringify(feedback, null, 2),
        },
      ]);
    } catch (error) {
      console.error('AI Feedback Error:', error);

      setAiResponses(prev => [
        ...prev,
        {
          type: 'feedback',
          title: 'Feedback Error',
          text:
            error.response?.data?.message ||
            'Unable to generate feedback. Please try again.',
        },
      ]);
    }
  };

  const handleRunCode = async () => {
    if (!code?.trim()) {
      setRunResult({
        status: 'error',
        message: 'Please write some code first.',
        output: '',
        error: '',
      });
      return;
    }

    setRunResult({
      status: 'running',
      message: 'Running your code...',
      output: '',
      error: '',
    });

    try {
      const response = await axiosInstance.post('/submissions/execute', {
        language,
        code,
        input,
      });

      const result = response.data.data;

      setRunResult({
        status: result.status,
        message: result.message || '',
        output: result.output || '',
        error: result.error || '',
        exitCode: result.exitCode,
      });
    } catch (error) {
      const backendData = error.response?.data;

      setRunResult({
        status: 'error',
        message: backendData?.message || 'Execution service unavailable.',
        output: backendData?.data?.output || '',
        error: backendData?.data?.error || '',
      });
    }
  };

  const handleSubmitCode = () => {
    setRunResult({
      status: 'running',
      message: 'Evaluating solution across comprehensive test suite...',
    });
    setTimeout(() => {
      const evaluation = evaluateCodeSubmission(code, problem);
      if (evaluation.passed) {
        markProblemSolved(problem._id);
        setRunResult({
          status: 'success',
          message: `Submission Accepted! All ${problem.testCases.length} standard and secret edge-case tests passed!`,
          runtimeMs: evaluation.executionTimeMs,
        });
        setAiResponses(prev => [
          ...prev,
          {
            type: 'feedback',
            title: 'Congratulations! Solution Verified',
            text: `You have successfully solved "${problem.title}". Your solution conforms to the expected time and space invariants.`,
          },
        ]);
      } else {
        setRunResult({
          status: 'error',
          message: evaluation.message,
          runtimeMs: evaluation.executionTimeMs,
        });
      }
    }, 500);
  };

  const isSolved = solvedProblemIds.includes(problem?._id);
  const badgeVariant =
    problem?.difficulty === 'Easy'
      ? 'easy'
      : problem?.difficulty === 'Medium'
        ? 'medium'
        : 'hard';

  return (
    <div className="content-wrapper">
      {/* Navigation Breadcrumb */}
      <div
        style={{
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link
          to="/problems"
          style={{ color: '#2563EB', fontWeight: 500, fontSize: '0.875rem' }}
        >
          ← Back to Problem Set
        </Link>
        {isSolved && (
          <span
            style={{
              color: '#059669',
              fontWeight: 600,
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#059669',
              }}
            ></span>
            Solved Successfully
          </span>
        )}
      </div>

      {/* Two-Column Layout */}
      <div className="problem-detail-grid">
        {/* Left Column: Problem Description & Code Editor */}
        <div className="problem-left-col">
          {/* Problem Card with scrollable details */}
          <section
            className="problem-desc-card"
            aria-labelledby="prob-title"
            style={{ maxHeight: '380px', overflowY: 'auto' }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '8px',
              }}
            >
              <h1 id="prob-title" style={{ marginBottom: 0 }}>
                {problem?.title}
              </h1>
              <div className="problem-badges-bar" style={{ marginBottom: 0 }}>
                <Badge variant={badgeVariant}>{problem?.difficulty}</Badge>
                <Badge variant="neutral">{problem?.category}</Badge>
              </div>
            </div>

            <div className="problem-text">{problem?.description}</div>

            {/* Examples */}
            {/* {problem.examples.map((ex, i) => (
              <div key={i} className="example-box">
                <div className="example-title">Example {i + 1}:</div>
                <div>
                  <strong>Input:</strong> <code>{ex.input}</code>
                </div>
                <div>
                  <strong>Output:</strong> <code>{ex.output}</code>
                </div>
                {ex.explanation && (
                  <div style={{ marginTop: '4px', color: '#64748B' }}>
                    <strong>Explanation:</strong> {ex.explanation}
                  </div>
                )}
              </div>
            ))} */}

            {/* Constraints */}
            {/* <div style={{ marginTop: '16px' }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  marginBottom: '6px',
                  color: '#0F172A',
                }}
              >
                Constraints:
              </div>
              <ul className="constraints-list">
                {problem?.constraints.map((c, i) => (
                  <li key={i}>
                    <code>{c}</code>
                  </li>
                ))}
              </ul>
            </div> */}
          </section>

          {/* Code Editor */}
          <section className="editor-card" aria-label="Code Editor">
            <div className="editor-toolbar">
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
              >
                <label
                  htmlFor="lang-select"
                  style={{ fontSize: '0.8rem', color: '#94A3B8' }}
                >
                  Language:
                </label>
                <select
                  id="lang-select"
                  className="lang-select"
                  value={language}
                  onChange={e => handleLanguageChange(e.target.value)}
                >
                  <option value="python">Python 3</option>
                  <option value="cpp">C++ 17</option>
                </select>
              </div>

              <div>
                <button
                  onClick={handleResetCode}
                  style={{
                    color: '#94A3B8',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                  title="Reset code to initial template"
                >
                  ↺ Reset Starter Code
                </button>
              </div>
            </div>

            <div className="monaco-editor-wrapper">
              <Editor
                height="500px"
                language={language === 'cpp' ? 'cpp' : 'python'}
                theme="vs-dark"
                value={code || ''}
                onChange={value => setCode(value ?? '')}
                options={{
                  automaticLayout: true,

                  // Editor appearance
                  fontSize: 14,
                  fontFamily: 'Fira Code, Consolas, monospace',
                  lineNumbers: 'on',
                  minimap: {
                    enabled: false,
                  },
                  scrollBeyondLastLine: false,
                  wordWrap: 'on',

                  // Indentation
                  tabSize: 4,
                  insertSpaces: true,
                  detectIndentation: false,
                  autoIndent: 'full',

                  // Coding assistance
                  formatOnPaste: true,
                  formatOnType: true,
                  autoClosingBrackets: 'always',
                  autoClosingQuotes: 'always',
                  autoSurround: 'languageDefined',
                  bracketPairColorization: {
                    enabled: true,
                  },

                  // Editor behavior
                  suggestOnTriggerCharacters: true,
                  quickSuggestions: true,
                  folding: true,
                  cursorBlinking: 'smooth',
                  smoothScrolling: true,
                  padding: {
                    top: 12,
                    bottom: 12,
                  },
                }}
              />
            </div>

            {/* Code Execution Console */}
            <div className="code-console">
              <div className="console-header">
                <div>
                  <h3>Code Console</h3>
                  <p>Provide custom input and see your program output.</p>
                </div>

                <span className={`console-status ${runResult.status}`}>
                  {runResult.status === 'running'
                    ? 'Running'
                    : runResult.status === 'success'
                      ? 'Completed'
                      : runResult.status === 'error'
                        ? 'Error'
                        : 'Ready'}
                </span>
              </div>

              <div className="console-grid">
                {/* Input */}
                <div className="console-panel">
                  <label htmlFor="program-input">
                    <span>⌨ Input</span>
                    <span className="console-hint">stdin</span>
                  </label>

                  <textarea
                    id="program-input"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Enter your input here...

Example:
5
10 20 30 40 50"
                    spellCheck="false"
                  />
                </div>

                {/* Output */}
                <div className="console-panel">
                  <label>
                    <span>▸ Output</span>
                    <span className="console-hint">stdout</span>
                  </label>

                  <pre className="console-output">
                    {runResult.status === 'running'
                      ? 'Executing your program...'
                      : runResult.output ||
                        'Your program output will appear here.'}
                  </pre>
                </div>
              </div>

              {/* Error message */}
              {runResult.error && (
                <div className="console-error">
                  <strong>Runtime Error</strong>
                  <pre>{runResult.error}</pre>
                </div>
              )}

              {runResult.message && runResult.status !== 'idle' && (
                <p className="console-message">{runResult.message}</p>
              )}
            </div>

            <div className="editor-actions-bar">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRunCode}
                disabled={runResult.status === 'running'}
                style={{
                  backgroundColor: '#1E293B',
                  color: '#F8FAFC',
                  borderColor: '#475569',
                }}
              >
                Run Code
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSubmitCode}
                disabled={runResult.status === 'running'}
              >
                {runResult.status === 'running'
                  ? 'Submitting...'
                  : 'Submit Code'}
              </Button>
            </div>
          </section>

          {/* Test Case / Execution Output Result */}
          {runResult.status !== 'idle' && (
            <div
              className={`execution-result ${
                runResult.status === 'success'
                  ? 'success'
                  : runResult.status === 'running'
                    ? ''
                    : 'error'
              }`}
            >
              <div className="execution-result-header">
                <strong>
                  {runResult.status === 'running'
                    ? 'Executing...'
                    : runResult.status === 'success'
                      ? 'Success'
                      : 'Execution Failed'}
                </strong>
              </div>

              {runResult.message && <p>{runResult.message}</p>}

              {runResult.output && (
                <pre className="execution-output">{runResult.output}</pre>
              )}

              {runResult.error && (
                <pre className="execution-error">{runResult.error}</pre>
              )}
            </div>
          )}
        </div>

        {/* Right Column: AI Assistant Panel */}
        <aside
          className="problem-right-col"
          aria-label="AI Teaching Assistant Guidance"
        >
          <div className="ai-panel">
            <div className="ai-panel-header">
              <div className="ai-header-left">
                <div className="ai-avatar" aria-hidden="true">
                  AI
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: '#0F172A',
                    }}
                  >
                    Agentic TA
                  </h3>
                  <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                    Socratic Algorithmic Mentor
                  </div>
                </div>
              </div>
              <span className="badge badge-primary">Active</span>
            </div>

            {/* AI Assistant Action Buttons */}
            <div className="ai-panel-buttons">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleGetHint}
                title="Get progressive hints without spoiling the answer"
              >
                💡 Get Hint
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleGetSteps}
                title="View high-level algorithmic breakdown steps"
              >
                📋 Get Steps
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleGetFeedback}
                title="Analyze your current code in editor"
              >
                🔍 Get Feedback
              </Button>
            </div>

            {/* AI Response Conversation Area */}
            <div className="ai-response-area">
              {aiResponses.map((res, idx) => (
                <div key={idx} className="ai-bubble">
                  <h4>{res.title}</h4>
                  <p style={{ whiteSpace: 'pre-line' }}>{res.text}</p>
                </div>
              ))}
            </div>

            {/* Quick Socratic Prompt Bar */}
            <div
              style={{
                padding: '12px 16px',
                borderTop: '1px solid #E2E8F0',
                backgroundColor: '#F8FAFC',
              }}
            >
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#64748B',
                  marginBottom: '6px',
                }}
              >
                QUICK QUESTIONS FOR TA:
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    setAiResponses(prev => [
                      ...prev,
                      {
                        type: 'chat',
                        title: 'Time & Space Complexity Inquiry',
                        text: `For this problem:\n- **Target Time Complexity:** $O(N)$ linear time by visiting each element a constant number of times.\n- **Space Complexity:** $O(N)$ when using an auxiliary hash map, or $O(1)$ auxiliary space if the input is sorted and two pointers can be used in-place.`,
                      },
                    ]);
                  }}
                  className="chat-suggestion-chip"
                >
                  What is the target complexity?
                </button>
                <button
                  onClick={() => {
                    setAiResponses(prev => [
                      ...prev,
                      {
                        type: 'chat',
                        title: 'Critical Edge Cases',
                        text: `Key edge cases to test:\n1. Array with minimum allowed length (e.g. 2 elements).\n2. Negative integers and zero.\n3. Repeated duplicate numbers adding up to the target.\n4. Extremes of 32-bit signed integer limits.`,
                      },
                    ]);
                  }}
                  className="chat-suggestion-chip"
                >
                  Common edge cases?
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
