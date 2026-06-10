const headers = { 'Content-Type': 'application/json' };

export const requestJson = async (url, options = {}) => {
  const response = await fetch(url, {
    headers,
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
};

export const postJson = async (url, payload) => {
  return requestJson(url, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
};
