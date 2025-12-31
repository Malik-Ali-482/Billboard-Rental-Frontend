const API_URL = 'http://localhost:3000';

export async function apiRequest(path, options = {}) {
  console.log('Making API request to:', path, 'with options:', options);

  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  console.log('Response status:', res.status, 'for path:', path);

  if (!res.ok) {
    let error;
    try {
      error = await res.json();
    } catch {
      error = { message: `HTTP ${res.status}: ${res.statusText}` };
    }
    console.error('API error:', error);
    throw error;
  }

  const data = await res.json();
  console.log('API response data:', data);
  return data;
}

export async function approveBillboard(id) {
  return apiRequest(`/billboards/${id}/approve`, {
    method: 'PATCH',
  });
}
