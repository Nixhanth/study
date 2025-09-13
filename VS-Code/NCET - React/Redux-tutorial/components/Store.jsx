import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './Counter';

const logger = (store) => (next) => (action) => {
  console.log("Dispatching:", action);
  const result = next(action);
  console.log("Next State:", store.getState());
  return result;
};

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
   middleware: getDefaultMiddleware => getDefaultMiddleware().concat(logger),
});


// import counterReducer from './Counter';
// import { legacy_createStore as createStore , applyMiddleware } from '@reduxjs/toolkit';

// const logger = (store) => (next) => (action) => {
//   console.log("Dispatching:", action);
//   const result = next(action);
//   console.log("Next State:", store.getState());
//   return result;
// };

// export const store = createStore(
//   counterReducer,
//   applyMiddleware(logger),
// );