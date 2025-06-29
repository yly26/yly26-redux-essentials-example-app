//This file serves as as central hub for re-exporting hooks from pre-typed Redux hooks.
import { useSelector, useDispatch } from 'react-redux';
import type { AppDispatch, RootState } from './store';

// Export the typed versions of useSelector and useDispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();