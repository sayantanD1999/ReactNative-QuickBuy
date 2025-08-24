import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AuthState = {
  user: { name: string } | null;
  loading: boolean;
};

const initialState: AuthState = {
  user: null,
  loading: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    signIn(state, action: PayloadAction<{ name: string }>) {
      state.user = action.payload;
    },
    signOut(state) {
      state.user = null;
    },
  },
});

export const { setLoading, signIn, signOut } = authSlice.actions;
export default authSlice.reducer;
