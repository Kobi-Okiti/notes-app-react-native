import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    headers: {
        "Content-Type": "application/json",
    }
})

export interface Note {
  _id: string;
  note: string;
}

export const getNotes = async (): Promise<Note[]> => {
    const res = await api.get("/notes");
    return res.data;
}

export const getNoteById = async(id: string): Promise<Note> => {
    const res = await api.get(`/notes/${id}`);
    return res.data;
}

export const createNote = async (data: {
  note: string;
}) => {
  return api.post("/notes", data);
};

export const updateNote = async (
  id: string,
  data: { note: string; }
) => {
  return api.patch(`/notes/${id}`, data);
};

export const deleteNote = async (id: string) => {
  return api.delete(`/notes/${id}`);
};
