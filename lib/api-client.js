export async function fetchJSONFromURL(url, timeout = 10000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'lkk-gen-cli/1.0.0'
      }
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('Response is not JSON format');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    clearTimeout(timeoutId);

    if (error.name === 'AbortError') {
      throw new Error(`Request timeout after ${timeout}ms`);
    }

    throw new Error(`Failed to fetch JSON: ${error.message}`);
  }
}

export async function fetchMultipleURLs(urls, options = {}) {
  const { concurrent = true } = options;

  if (concurrent) {
    return Promise.allSettled(
      urls.map(async url => {
        try {
          const data = await fetchJSONFromURL(url);
          return { url, data, success: true };
        } catch (error) {
          return { url, error: error.message, success: false };
        }
      })
    );
  } else {
    const results = [];
    for (const url of urls) {
      try {
        const data = await fetchJSONFromURL(url);
        results.push({ url, data, success: true });
      } catch (error) {
        results.push({ url, error: error.message, success: false });
      }
    }
    return results;
  }
}