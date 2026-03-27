import axios from 'axios';

// Initialize Axios instance
const api = axios.create({
  baseURL: 'https://api.yourfriend.com',
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Fetch all menu categories and items
 */
export const fetchMenuItems = async () => {
  try {
    const response = await api.get('/menu');
    return response.data;
  } catch (error) {
    console.error('Error fetching menu items:', error);
    throw error;
  }
};

/**
 * Fetch customer testimonials
 */
export const fetchTestimonials = async () => {
  try {
    const response = await api.get('/testimonials');
    return response.data;
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    throw error;
  }
};

/**
 * Submit a new table reservation
 */
export const submitReservation = async (data) => {
  try {
    const response = await api.post('/reservations', data);
    return response.data;
  } catch (error) {
    console.error('Error submitting reservation:', error);
    throw error;
  }
};

export default api;
