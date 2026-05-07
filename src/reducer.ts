import { INCREASE, DECREASE, type Action } from "./actions";

export type State = {
  value: number;
};

export default function reducer(state: State = { value: 0 }, action: Action) { // 초기값 0으로 세팅
  switch (action.type) {
    case INCREASE:
      return { ...state, value: state.value + 1 };
    case DECREASE:
      return { ...state, value: state.value - 1 };
    default:
      return state;
  }
}
