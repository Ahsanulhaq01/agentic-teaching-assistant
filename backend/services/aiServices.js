import axios from 'axios';
const AGENT_URL = 'http://localhost:8000';
const AGENT_TIMEOUT_MS = 10000;

async function callExplain(concept, topic) {
  return postToAgent('/explain', { concept, topic });
}

async function callHint(problem, student_code) {
  return postToAgent('/hint', { problem, student_code });
}

async function callFeedback(code, problem) {
  return postToAgent('/feedback', { code, problem });
}

async function callSteps(data, problem) {
  return postToAgent('/steps', { data, problem });
}

async function callChat(message, history) {
  return postToAgent('/chat', { message, history });
}

async function postToAgent(path, body) {
  try {
    const response = await axios.post(`${AGENT_URL}${path}`, body, {
      timeout: AGENT_TIMEOUT_MS,
    });

    return response.data;
  } catch (error) {
    if (!error.response) {
      const isTimeout = error.code === 'ECONNABORTED' || error.message.includes('timeout');
      const causeOfError = isTimeout
        ? `timed out after ${AGENT_TIMEOUT_MS / 1000}s`
        : error.message;
      throw new Error(`Agent ${path} ${causeOfError}`, {
        cause: error,
      });
    }

    const { status, data } = error.response;
    const detail = data && data.error ? `: ${data.error}` : '';

    // const enhancedError = new Error(`Agent ${path} responded ${status}${detail}`);
    const enhancedError = new Error(`Agent ${path} responded ${status}${detail}`, { cause: error });
    enhancedError.status = status;
    enhancedError.detail = data && data.error ? data.error : null;

    throw enhancedError;
  }
}

export { callExplain, callHint, callFeedback, callSteps, callChat };
