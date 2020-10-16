import axios from 'axios';

const api = axios.create({
  baseURL: 'http://www.icoded.com.br/api/v2'
});

export default api;
