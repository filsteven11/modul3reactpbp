import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { UserInfo } from '../type'

interface AuthState {
  userInfo?: UserInfo
}

const initialState: AuthState = {
  userInfo: undefined,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<UserInfo | undefined>) => {
      state.userInfo = action.payload
    },
  },
})

export const { setUserInfo } = authSlice.actions
export default authSlice.reducer
