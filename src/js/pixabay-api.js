import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const PIXABAY_API_KEY = import.meta.env.VITE_PIXABAY_KEY;

export function getImagesByQuery(query) {
  if (!PIXABAY_API_KEY) {
    return Promise.reject(new Error('Missing Pixabay API key'));
  }

  return axios
    .get(BASE_URL, {
      params: {
        key: PIXABAY_API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(({ data }) => data);
}
