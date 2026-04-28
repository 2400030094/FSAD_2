import api from './api';

export const getPosts = (page = 0, size = 10, sortBy = 'createdAt') => {
  return api.get(`/posts?page=${page}&size=${size}&sortBy=${sortBy}`);
};

export const getFarmerPosts = (farmerId, page = 0, size = 10) => {
  return api.get(`/posts/farmer/${farmerId}?page=${page}&size=${size}`);
};

export const createPost = (postDto) => {
  return api.post('/posts', postDto);
};

export const createAnswer = (answerDto) => {
  return api.post('/answers', answerDto);
};

export const getSchemes = () => {
  return api.get('/schemes');
};

export const createScheme = (schemeDto) => {
  return api.post('/schemes', schemeDto);
};
