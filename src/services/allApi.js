import axiosConfig from "./axiosConfig"
import { baseURL } from "./BaseURL"

export const getBooks = async () => {
  return await axiosConfig('get', `${baseURL}/books`, "")
}

export const addBook = async (reqBody) => {
  return await axiosConfig('post', `${baseURL}/books`, reqBody)
}

export const deleteBook = async (id) => {
  return await axiosConfig('delete', `${baseURL}/books/${id}`, {})
}

export const editBook = async (id, reqBody) => {
  return await axiosConfig('put', `${baseURL}/books/${id}`, reqBody)
}