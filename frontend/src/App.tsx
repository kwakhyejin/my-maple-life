import { useState } from 'react';

function App() {
  const checklistItems = [
  { id: 1, title: '여권 준비하기', completed: false },
  { id: 2, title: '항공권 예약하기', completed: false},
  { id: 3, title: '워홀 보험 가입하기', completed: false },
  { id: 4, title: '짐 싸기', completed: false },
  ];
  
  const [items, setItems] = useState(checklistItems);
  
  function toggleItem(id: number) {
    setItems((prevItems) => 
      prevItems.map((item) =>
        item.id === id
      ? {...item, completed: !item.completed}
        : item) 
    );
  }
  return (
      <div>
        <h1>메이플라이프 🍁</h1>
        <h2>출국 준비</h2>
        <ul>
          {items.map((item => (
            <li key={item.id}>
              <label>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleItem(item.id)}
                />
                {item.title}
              </label>

              <span>
                {' '}
                {item.completed ? '완료!' : '아직 준비 중'}
              </span>
            </li>
          )))}

        </ul>
      </div>
  );
}
export default App;

