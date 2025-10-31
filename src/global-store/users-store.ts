import { create } from 'zustand'
import { IUser } from '@/interfaces'

const usersGlobalStore = create((set) => ({
  user: null,
  setUser: (payload: IUser) => set({ user: payload }),
}))

export default usersGlobalStore;

export interface IUsersGlobalStore {
  user: IUser | null;
  setUser: (user: IUser) => void;
}