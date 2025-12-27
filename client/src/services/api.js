import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// Warn if using localhost in production
if (import.meta.env.MODE === 'production' && API_BASE_URL.includes('localhost')) {
  console.error('⚠️ WARNING: API_BASE_URL is set to localhost in production mode!');
  console.error('⚠️ Set VITE_API_BASE_URL environment variable in Vercel to your Render backend URL');
}

console.log('🌐 API Base URL:', API_BASE_URL);
console.log('🔍 Environment:', import.meta.env.MODE);
// #region agent log
fetch('http://127.0.0.1:7242/ingest/19de1faf-0c8e-405e-a9bb-8ec68df77bfb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'api.js:3',message:'API_BASE_URL initialized',data:{apiBaseUrl:API_BASE_URL,envVar:import.meta.env.VITE_API_BASE_URL,isLocalhost:API_BASE_URL.includes('localhost'),mode:import.meta.env.MODE},timestamp:Date.now(),sessionId:'debug-session',runId:'deployment-debug',hypothesisId:'A'})}).catch(()=>{});
// #endregion

const instance = axios.create({ 
  baseURL: `${API_BASE_URL}/api`, 
  timeout: 60000,  // 60 seconds for Render free tier cold starts
  withCredentials: false
});
let token = null;

// Mark network errors so UI can show meaningful messages
instance.interceptors.response.use(
  res => res,
  err => {
    if (!err.response) {
      // network / CORS / backend down
      err.isNetworkError = true;
      // Enhance error message for better debugging
      if (err.code === 'ERR_NETWORK' || err.code === 'ECONNREFUSED') {
        err.userMessage = `Cannot connect to backend at ${err.config?.baseURL || API_BASE_URL}. Please check if the backend is running and VITE_API_BASE_URL is set correctly.`;
      } else if (err.code === 'ETIMEDOUT' || err.message?.includes('timeout')) {
        err.userMessage = 'Request timed out. If using Render free tier, the backend may be "sleeping" and needs 30-60 seconds to wake up. Please wait a moment and try again.';
      } else {
        err.userMessage = `Network error: ${err.message}. Check your internet connection and backend URL.`;
      }
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/19de1faf-0c8e-405e-a9bb-8ec68df77bfb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'api.js:18',message:'Network error detected',data:{message:err.message,code:err.code,config:{url:err.config?.url,baseURL:err.config?.baseURL,method:err.config?.method},isNetworkError:true,userMessage:err.userMessage},timestamp:Date.now(),sessionId:'debug-session',runId:'deployment-debug',hypothesisId:'B,C,D'})}).catch(()=>{});
      // #endregion
    }
    return Promise.reject(err);
  }
);

const setToken = (t) => {
  token = t;
  if (t) instance.defaults.headers.common['Authorization'] = `Bearer ${t}`;
  else delete instance.defaults.headers.common['Authorization'];
};

// Request interceptor for debugging
instance.interceptors.request.use(
  (config) => {
    console.log('📤 Request:', config.method?.toUpperCase(), config.url, 'Base:', config.baseURL);
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/19de1faf-0c8e-405e-a9bb-8ec68df77bfb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'api.js:34',message:'Request initiated',data:{method:config.method,url:config.url,baseURL:config.baseURL,fullUrl:`${config.baseURL}${config.url}`},timestamp:Date.now(),sessionId:'debug-session',runId:'deployment-debug',hypothesisId:'A,B'})}).catch(()=>{});
    // #endregion
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/19de1faf-0c8e-405e-a9bb-8ec68df77bfb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'api.js:39',message:'Request interceptor error',data:{message:error.message,stack:error.stack},timestamp:Date.now(),sessionId:'debug-session',runId:'deployment-debug',hypothesisId:'B'})}).catch(()=>{});
    // #endregion
    return Promise.reject(error);
  }
);

export default { instance, setToken };
