import React, { useState, useEffect, useContext } from 'react';
import { Container, Typography, Box } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { getPosts, createAnswer } from '../services/dataService';
import PostCard from '../components/PostCard';

const ExpertDashboard = () => {
  const { currentUser } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);

  const loadPosts = async () => {
    try {
      const response = await getPosts(0, 50); // Get recent 50 posts broadly
      setPosts(response.data.content);
    } catch (error) {
      console.error("Failed to load posts", error);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleAnswerSubmit = async (postId, content) => {
    try {
      await createAnswer({ content, postId, expertId: currentUser.id });
      loadPosts(); // Refresh posts to show new answer
    } catch (error) {
      console.error("Failed to post answer", error);
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>Expert Dashboard</Typography>
      <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
        Help farmers by providing your expert advice to their questions below.
      </Typography>

      <Box>
        {posts.map(post => (
          <PostCard key={post.id} post={post} onAnswerSubmit={handleAnswerSubmit} isExpert={true} />
        ))}
      </Box>
    </Container>
  );
};

export default ExpertDashboard;
