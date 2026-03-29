import 'izitoast/dist/css/iziToast.min.css';
import 'loaders.css/loaders.min.css';
import iziToast from 'izitoast';

import { getImagesByQuery } from './js/pixabay-api.js';
import {
  clearGallery,
  createGallery,
  hideLoader,
  showLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');

form.addEventListener('submit', event => {
  event.preventDefault();

  const query = event.currentTarget.elements['search-text'].value.trim();

  if (!query) {
    iziToast.warning({
      position: 'topRight',
      message: 'Please enter a search query.',
    });
    return;
  }

  clearGallery();
  showLoader();

  getImagesByQuery(query)
    .then(data => {
      if (!data.hits.length) {
        iziToast.error({
          position: 'topRight',
          message:
            'Sorry, there are no images matching your search query. Please try again!',
        });
        return;
      }

      createGallery(data.hits);
    })
    .catch(error => {
      const message = error.message.includes('Pixabay API key')
        ? 'Add your Pixabay API key to the VITE_PIXABAY_KEY variable.'
        : 'Something went wrong. Please try again later.';

      iziToast.error({
        position: 'topRight',
        message,
      });
    })
    .finally(() => {
      hideLoader();
      form.reset();
    });
});
