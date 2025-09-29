import axios from 'axios';

// Unsplash API configuration
// Unsplash API configuration from https://unsplash.com/developers
const UNSPLASH_ACCESS_KEY = 'Kk1IpZzK47teoZsBdcjrFbBXxyMgGXVGah7umKHsDjA';
const UNSPLASH_API_URL = 'https://api.unsplash.com';

// Cache to store fetched images
const imageCache: Record<string, string> = {};

/**
 * Fetch an image URL from Unsplash based on a search term
 * @param searchTerm - The term to search for (e.g., "Sunflower", "Lion")
 * @returns Promise resolving to an image URL or null if not found
 */
export const fetchUnsplashImage = async (searchTerm: string): Promise<string | null> => {
  // Check cache first
  if (imageCache[searchTerm]) {
    return imageCache[searchTerm];
  }

  try {
    const response = await axios.get(`${UNSPLASH_API_URL}/search/photos`, {
      params: {
        query: searchTerm,
        per_page: 1,
        orientation: 'landscape'
      },
      headers: {
        Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`
      }
    });

    const imageUrl = response.data.results[0]?.urls?.regular || null;
    
    // Cache the result
    if (imageUrl) {
      imageCache[searchTerm] = imageUrl;
    }
    
    return imageUrl;
  } catch (error) {
    console.error(`Error fetching image for ${searchTerm}:`, error);
    return null;
  }
};

/**
 * Preload images for a list of organisms
 * @param organismNames - Array of organism names to preload images for
 */
export const preloadOrganismImages = async (organismNames: string[]): Promise<void> => {
  const promises = organismNames.map(name => fetchUnsplashImage(name));
  await Promise.all(promises);
};