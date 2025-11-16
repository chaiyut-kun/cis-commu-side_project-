import { createContext } from "react";
import type { User } from "../types/user";

export const UserCtx = createContext<User | null>(null);
