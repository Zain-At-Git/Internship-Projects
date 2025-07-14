import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store/store';
import { useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState } from '../store/store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;