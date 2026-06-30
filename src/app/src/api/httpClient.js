import {
    API_BASE_URL,
    HTTP_HEADERS,
    HTTP_METHODS,
} from '../constants/api';

const JSON_HEADERS = {
    [HTTP_HEADERS.CONTENT_TYPE]: HTTP_HEADERS.JSON,
};

function buildUrl(endpoint) {
    return `${API_BASE_URL}${endpoint}`;
}

async function parseResponse(response) {
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || `Request failed: ${response.status}`);
    }
    return data;
}

export async function handleGetRequest(endpoint) {
    const response = await fetch(buildUrl(endpoint));
    return parseResponse(response);
}

export async function handlePostRequest(endpoint, body) {
    const response = await fetch(buildUrl(endpoint), {
        method: HTTP_METHODS.POST,
        headers: JSON_HEADERS,
        body: JSON.stringify(body),
    });
    return parseResponse(response);
}
