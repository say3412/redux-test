import type { RootState } from "./store";
import { useDispatch, useSelector } from "react-redux";
import { chagename } from "./userSlice";
import { useRef } from "react";

export default function Counter() {
  const name = useSelector((state: RootState) => state.user.name);
  const dispatch = useDispatch();
  const nameRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <h1>{name}</h1>
      <input type="text" ref={nameRef}/>
      <button onClick={() => dispatch(chagename(nameRef.current?.value || ''))}>change name</button>
    </div>
  );
}
