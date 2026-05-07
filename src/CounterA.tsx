import { useDispatch, useSelector } from "react-redux";
import { increase, decrease } from "./countSlice";
import { changeName } from "./userSlice";
import type { RootState } from "./store";
import { useRef } from "react";

export default function CounterA() {
  const count = useSelector((state: RootState) => state.counter.value);
  const name = useSelector((state: RootState) => state.user.name);
  const dispatch = useDispatch();

  const nameRef = useRef<HTMLInputElement>(null);

  return (
    <div>
        <h1>{name}</h1>
        <h1>{count}</h1>
      <button onClick={() => dispatch(increase())}>
        <h1>+</h1>
      </button>
      <button onClick={() => dispatch(decrease())}>
        <h1>-</h1>
      </button>
      <input type="text" ref={nameRef}/>
      <button onClick={() => dispatch(changeName(nameRef.current?.value || ''))}>
        <h1>이름변경</h1>
      </button>
    </div>
  );
}
