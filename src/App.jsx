// useReducerni import qilip olamiz
import { useReducer } from "react";

// qiymat saqlash uchun  object ochilish sababi bunda bir necha qiymat saqlash mumkin yani count loadin proprtylarini hozirda bizda bitta prorty bor
const inintialState = {
  // boshlangich qiymat
  count: 0,
};

// Todo bilan ishlash uchun function yani icrement decrement reset boshqarish uchun
// state initialState ichidagi malumotiga teng action yangi kelyotgan malumot
function reducer(state, action) {
  switch (action.type) {
    // bu yerda action turi tekshiriladi yani foydalanuvchi qaysi tugmani bosganiga qarap shart ishlashi uchun
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return {
        count: state.count > 0 ? state.count - 1 : 0,
      };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}
const App = () => {
  // ishga tushuramiz
  const [state, dispatch] = useReducer(reducer, inintialState);

  return (
    <div
      style={{
        padding: 30,
        backgroundColor: "blue",
        width: 400,
        height: 400,
      }}
    >
      <h2>Count: {state.count}</h2>
      <button
        onClick={() => {
          dispatch({ type: "increment" });
        }}
      >
        +
      </button>
      <button
        onClick={() => {
          dispatch({ type: "decrement" });
        }}
      >
        -
      </button>
      <button
        onClick={() => {
          dispatch({ type: "reset" });
        }}
      >
        reset
      </button>
    </div>
  );
};

export default App;
