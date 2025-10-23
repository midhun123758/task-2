import React from "react";


const initialState = {
  message: 'Hello World',
};

export default function messageReducer(state = initialState, action) {
  switch (action.type) {
    case 'CHANGE_MESSAGE':
      return { message: action.payload };

    default:
      return state;
  }
}
