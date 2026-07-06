import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';
import { getStoredUser, saveStoredUser } from '../utils/authStorage';

const stored = getStoredUser();

const mergeSession = (user, apiUser) => {
  const token = user?.token || getStoredUser()?.token;
  return { ...apiUser, token };
};

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', credentials);
    saveStoredUser(data);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});

export const registerUser = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/register', payload);
    saveStoredUser(data);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Registration failed');
  }
});

export const fetchMe = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/auth/me');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Session invalid');
  }
});

export const changePassword = createAsyncThunk('auth/changePassword', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.put('/auth/password', payload);
    saveStoredUser(data);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Could not update password');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: stored,
    profile: null,
    loading: false,
    error: null,
    authReady: false,
    passwordMessage: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.profile = null;
      state.error = null;
      state.passwordMessage = null;
      saveStoredUser(null);
    },
    setAuthReady: (state) => {
      state.authReady = true;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    clearPasswordMessage: (state) => {
      state.passwordMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload;
        s.error = null;
      })
      .addCase(loginUser.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(registerUser.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(registerUser.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload;
        s.error = null;
      })
      .addCase(registerUser.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(fetchMe.pending, (s) => {
        s.loading = true;
      })
      .addCase(fetchMe.fulfilled, (s, a) => {
        s.loading = false;
        s.profile = a.payload.playerProfile;
        s.user = mergeSession(s.user, a.payload.user);
        saveStoredUser(s.user);
      })
      .addCase(fetchMe.rejected, (s) => {
        s.loading = false;
        s.user = null;
        s.profile = null;
        saveStoredUser(null);
      })
      .addCase(changePassword.pending, (s) => {
        s.loading = true;
        s.passwordMessage = null;
        s.error = null;
      })
      .addCase(changePassword.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload;
        s.passwordMessage = 'Password updated successfully.';
      })
      .addCase(changePassword.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      });
  },
});

export const { logout, setAuthReady, clearAuthError, clearPasswordMessage } = authSlice.actions;
export default authSlice.reducer;
