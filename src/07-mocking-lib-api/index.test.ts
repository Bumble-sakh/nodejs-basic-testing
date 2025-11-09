import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((fn) => fn),
}));

describe('throttledGetDataFromApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should create instance with provided base url', async () => {
    const mockGet = jest.fn().mockResolvedValue({ data: {} });
    const mockAxiosClient = {
      get: mockGet,
    };
    (axios.create as jest.Mock).mockReturnValue(mockAxiosClient);

    await throttledGetDataFromApi('/posts/1');

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const relativePath = '/posts/1';
    const mockData = { id: 1, title: 'Test' };
    const mockGet = jest.fn().mockResolvedValue({ data: mockData });
    const mockAxiosClient = {
      get: mockGet,
    };
    (axios.create as jest.Mock).mockReturnValue(mockAxiosClient);

    await throttledGetDataFromApi(relativePath);

    expect(mockGet).toHaveBeenCalledWith(relativePath);
  });

  test('should return response data', async () => {
    const mockData = { id: 1, title: 'Test', body: 'Test body' };
    const mockGet = jest.fn().mockResolvedValue({ data: mockData });
    const mockAxiosClient = {
      get: mockGet,
    };
    (axios.create as jest.Mock).mockReturnValue(mockAxiosClient);

    const result = await throttledGetDataFromApi('/posts/1');

    expect(result).toEqual(mockData);
  });
});
