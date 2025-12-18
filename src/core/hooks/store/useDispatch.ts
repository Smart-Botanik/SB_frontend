import { useDispatch as useReduxDispatch } from "react-redux";

import type { TAppDispatch } from "@/core/store/store";

export const useDispatch = () => useReduxDispatch<TAppDispatch>();
