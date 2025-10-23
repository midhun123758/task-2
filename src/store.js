import React from "react";


import { combineReducers, createStore } from 'redux';
import { CounterReducer } from './counter';
import messageReducer from './message';

const rootReducer = combineReducers({
  counter: CounterReducer,
  message: messageReducer,
});

const store = createStore(rootReducer);

export default store;
