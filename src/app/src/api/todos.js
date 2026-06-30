import { API_ENDPOINTS } from '../constants/api';
import { handleGetRequest, handlePostRequest } from './httpClient';

export async function fetchTodos() {
    return handleGetRequest(API_ENDPOINTS.TODOS);
}

export async function createTodo(description) {
    return handlePostRequest(API_ENDPOINTS.TODOS, { description });
}
