import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: number;
  name: string;
  email: string; 
  phone?: string;
}

interface UserState {
  data: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  data: null,
  loading: false,
  error: null,
};

const mockUsers: Record<number, User> = {
  1: { id: 1, name: "Sujan Naidu ", email: "sujan.naidu@gmail.com",phone: "123-456-7890" },
  2: { id: 2, name: "Charan Surya", email: "Charan.Surya@gmail.com",phone: "987-654-3210" },
  3: { id: 3, name: "Surya", email: "Surya@gmail.com",phone: "555-555-5555" },
};

export const fetchUser = createAsyncThunk<User, number>(
  'user/fetchUser',
  async (id: number, { rejectWithValue }) => {
    await new Promise(resolve => setTimeout(resolve, 500)); 

    const user = mockUsers[id];

    if (user) {
      return user; 
    } else {
      return rejectWithValue(`User with ID ${id} not found.`);
    }
  }
);

const userSlice = createSlice({ /// pending stae is loading
    ///fulfilled statrus 201 200 
    ///rejected 
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Unknown error occurred.';
      });
  },
});

export default userSlice.reducer;




