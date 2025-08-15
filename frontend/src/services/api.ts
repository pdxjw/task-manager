import axios from 'axios';
import { 
  User, 
  Task, 
  Team, 
  CreateTaskDto, 
  UpdateTaskDto, 
  AuthResponse, 
  ApiResponse 
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (credentials: { email: string; password: string }) =>
    apiClient.post<AuthResponse>('/auth/login', credentials),
  
  register: (userData: {
    email: string;
    username: string;
    password: string;
    firstName?: string;
    lastName?: string;
  }) => apiClient.post<AuthResponse>('/auth/register', userData),
  
  getCurrentUser: () =>
    apiClient.get<ApiResponse<{ user: User }>>('/auth/me'),
};

// Tasks API
export const tasksApi = {
  getTasks: (params?: {
    status?: string;
    priority?: string;
    teamId?: string;
    page?: number;
    limit?: number;
  }) => apiClient.get<ApiResponse<{ tasks: Task[] }>>('/tasks', { params }),
  
  getTask: (id: string) =>
    apiClient.get<ApiResponse<{ task: Task }>>(`/tasks/${id}`),
  
  createTask: (data: CreateTaskDto) =>
    apiClient.post<ApiResponse<{ task: Task }>>('/tasks', data),
  
  updateTask: (id: string, data: UpdateTaskDto) =>
    apiClient.put<ApiResponse<{ task: Task }>>(`/tasks/${id}`, data),
  
  deleteTask: (id: string) =>
    apiClient.delete<ApiResponse<{}>>(`/tasks/${id}`),
};

// Teams API
export const teamsApi = {
  getTeams: () =>
    apiClient.get<ApiResponse<{ teams: Team[] }>>('/teams'),
  
  createTeam: (data: { name: string; description?: string }) =>
    apiClient.post<ApiResponse<{ team: Team }>>('/teams', data),
};

export default apiClient;