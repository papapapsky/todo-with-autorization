import { configureStore, createSlice } from "@reduxjs/toolkit";
type setDataState = {
  email: string;
  password: string;
};

type ActionPayload = {
  payload: setDataState;
};

const userDataSet = createSlice({
  name: "userDataSet",
  initialState: {
    email: "",
    password: "",
  },
  reducers: {
    setData: (state: setDataState, action: ActionPayload) => {
      state.email = action.payload.email;
      state.password = action.payload.password;
    },
  },
});

type IdeleteNotifyAction = {
  payload: {
    state: boolean;
  };
};

type IdeleteNotify = {
  notify: string;
  showNotify: boolean;
};

const deleteNotifySlice = createSlice({
  name: "userDataSet",
  initialState: {
    notify: "Your account succesfully deleted!",
    showNotify: false,
  } as IdeleteNotify,
  reducers: {
    deleteNotify: (state: IdeleteNotify, action: IdeleteNotifyAction) => {
      state.notify = "Your account succesfully deleted!";
      state.showNotify = action.payload.state;
    },
  },
});

export const { setData } = userDataSet.actions;
export const { deleteNotify } = deleteNotifySlice.actions;

export const store = configureStore({
  reducer: {
    userData: userDataSet.reducer,
    deleteNotify: deleteNotifySlice.reducer,
  },
});

export type deleteAccountRootState = ReturnType<typeof store.getState>;
