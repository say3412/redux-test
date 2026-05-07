import { store, type RootState } from "./store";
import { increase, decrease } from './counterSlice';
import { changeName } from './userSlice';
import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";

export default function Display() {
    const count = useSelector((state: RootState) => state.counter.value);
    const name = useSelector((state: RootState) => state.user.name);
    const dispatch = useDispatch();

    const nameRef = useRef<HTMLInputElement>(null);

    return (
        <div>
            <h3>{count}</h3>
            <button onClick={() => dispatch(increase())}><h3>+</h3></button>
            <button onClick={() => dispatch(decrease())}><h3>-</h3></button>
            <br />
            <input type="text" ref={nameRef} />
            <h2>{name}</h2>
            <button onClick={() => dispatch(changeName(nameRef.current?.value || ''))}>change name</button>
        </div>
    )
}