import { create } from 'zustand'
import { IPackage } from '@/interfaces'

const packagesGlobalStore = create((set) => ({
    selectedPackage: null,
    setSelectedPackage: (payload: IPackage) => set({ selectedPackage: payload }),
}))

export default packagesGlobalStore;

export interface IPackagesGlobalStore {
    selectedPackage: IPackage | null;
    setSelectedPackage: (packageData: IPackage) => void;
}