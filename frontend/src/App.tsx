import { useState } from 'react';
import './App.css';
import ProgressCard  from './components/ProgressCard';
// import * as ProgressCard from './components/Card'; 함수 전체 가져오기 but, export하지 않은건 가져올수 없다.

// 타입지정하기
type  ChecklistItem = {
  id : number;
  title: string;
  completed: boolean;
}

function App() {
  const checklistItems: ChecklistItem[] = [
  { id: 1, title: '여권 준비하기', completed: false },
  { id: 2, title: '항공권 예약하기', completed: false},
  { id: 3, title: '워홀 보험 가입하기', completed: false },
  { id: 4, title: '짐 싸기', completed: false },
  ];
  
// 타입 추론
const [items, setItems] = useState(checklistItems);

// 타입 명시
//const [items, setItems] = useState<ChecklistItem[]>(checklistItems);
  
// 전체 준비 진행률 구하기  
  const totalCount = items.length; // 전체 카운트

  const completedCount = items.filter(item => item.completed).length;  // 완료한 항목 개수

  const progress = totalCount === 0 ? 0 : completedCount/totalCount*100; // 전체 진행률 계산
  


  function toggleItem(id: number) {
    setItems((prevItems) => 
      prevItems.map((item) =>
        item.id === id
      ? {...item, completed: !item.completed}
        : item) 
    );
  }
  return (
  <div className="app">
    {/* 상단 메뉴 */}
    <header className="app-header">
      <span className="app-logo">🍁 My Maple Life</span>
      <span className="user-avatar">J</span>
    </header>

    <main className="dashboard">
      {/* 인사말: 이름은 나중에 로그인 정보와 연결 */}
      <section className="welcome">
        <h1>안녕하세요, Jin님</h1>
        <p>현재 단계: 출국 준비</p>
      </section>
    
    {/* 전체 준비 진행률 */}
    <ProgressCard
      title="전체 준비 진행률"
      progress={progress}
      completedCount={completedCount}
      totalCount={totalCount}
    />      
      {/* 체크리스트 카드 */}
      <section className="checklist-card">
        <h2>전체 체크리스트</h2>
        <p className="section-description">
          준비한 항목을 하나씩 체크해 보세요.
        </p>
        <h3 className="stage-title">출국 준비</h3>
        <ul className="checklist">
          {items.map((item) => (
            <li className="checklist-item" key={item.id}>
              <label className="checklist-label">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleItem(item.id)}
                />
                <span>{item.title}</span>
              </label>

              <span className="item-status">
                {item.completed ? '완료!' : '아직 준비 중'}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  </div>
);
}
export default App;

