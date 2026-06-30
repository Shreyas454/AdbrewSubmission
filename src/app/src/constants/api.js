export const DEFAULT_API_BASE_URL = 'http://localhost:8000';
export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || DEFAULT_API_BASE_URL;

export const API_ENDPOINTS = {
    TODOS: '/todos/',
};

export const HTTP_METHODS = {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    PATCH: 'PATCH',
    DELETE: 'DELETE',
};

export const HTTP_HEADERS = {
    CONTENT_TYPE: 'Content-Type',
    JSON: 'application/json',
};
