/*import axios from "axios";

const api = axios.create({
    baseURL :"http://localhost:5001/api",
})

export default api;*/
// In your api.js (axios configuration)
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5003/api', // or your backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;