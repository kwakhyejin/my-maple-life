import { useState } from 'react';
import './App.css';
import ProgressCard  from './components/ProgressCard';
// import * as ProgressCard from './components/Card'; 함수 전체 가져오기 but, export하지 않은건 가져올수 없다.
import type { ChecklistItem, Step } from './types/checklists';
import ChecklistSection from './components/ChecklistSection';

function App() {
  const checklistItems: ChecklistItem[] = [
  { id: 1, title: '여권 준비하기', completed: false, step: '출국 준비', templateId: 101 },
  { id: 2, title: '항공권 예약하기', completed: false, step: '출국 준비', templateId: 102},
  { id: 3, title: '워홀 보험 가입하기', completed: false, step: '출국 준비', templateId: 103 },
  { id: 4, title: '짐 싸기', completed: false, step: '출국 준비', templateId: 104 },
  { id: 5, title: 'SIN 번호 발급받기', completed: false, step: '초기 정착', templateId: 105 },
  { id: 6, title: '캐나다 은행 계좌 개설하기', completed: false, step: '초기 정착', templateId: 106 },
  { id: 7, title: '이력서 작성하기', completed: false, step: '정착 이후', templateId: 107 },
  { id: 8, title: '구직 활동하기', completed: false, step: '정착 이후', templateId: 108 }
];
  
// 타입 추론
const [items, setItems] = useState(checklistItems);
// 타입 명시
//const [items, setItems] = useState<ChecklistItem[]>(checklistItems);

// 기존 항목 추가용

// 단계별 체크리스트 분류
const departureItems = items.filter(
  (item) => item.step === '출국 준비'
);
const earlyItems = items.filter(
  (item) => item.step === '초기 정착'
);
const afterItems = items.filter(
  (item) => item.step === '정착 이후'
);


// 전체 준비 진행률 구하기  
// const totalCount = items.length; // 전체 카운트

// const completedCount = items.filter(item => item.completed).length;  // 완료한 항목 개수

//const progress = totalCount === 0 ? 0 : completedCount/totalCount*100; // 전체 진행률 계산
  
  function toggleItem(id: number) {
    setItems((prevItems) => 
      prevItems.map((item) =>
        item.id === id
      ? {...item, completed: !item.completed}
        : item) 
    );
  }

  function addItem(step: Step, title: string) {
    setItems((prevItems) => {
      const newItem: ChecklistItem = {
        id: Math.max(0, ...prevItems.map(item => item.id)) + 1,
        title: title,
        completed: false,
        step: step,
        templateId: null,
      };
        return [...prevItems, newItem];
    });
  }
  // prevItems는 전체 배열, item은 전체배열 내 객체 하나
  function updateItem(id: number, title: string) {
    setItems((preveItems) => 
      preveItems.map((item) => 
        item.id === id
          ? {...item, title: title }
          : item
        )
      );
  }

  // 전체 및 단계별 진행률 계산
  function calculateProgress(items: ChecklistItem[]) {
    const totalCount = items.length;  // 단계별 항목의 개수 전체 카운트
    const completedCount = items.filter((item) => item.completed).length; // 완료된 항목 개수 카운트
    
    // 프로그레스바 수치위해 완료 / 전체 항목을 백분율로 계산
    const progress = totalCount === 0 
      ? 0 
      : Math.round((completedCount / totalCount) * 100);
    return { totalCount, completedCount, progress };
  }

  // 전체 진행률
  const totalProgress = calculateProgress(items);

  // 단계별 진행률
  const departureProgress = calculateProgress(departureItems); // 출국준비항목 진행률
  const earlyProgress = calculateProgress(earlyItems);  // 초기 정착 항목 진행률
  const afterProgress = calculateProgress(afterItems);  // 정착 이후 항목 진행률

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
      <div className="progress-container">
        {/* 전체 준비 진행률 */}
        <ProgressCard
          title="전체 준비 진행률"
          totalCount={totalProgress.totalCount}
          completedCount={totalProgress.completedCount}
          progress={totalProgress.progress}
        />     
        {/* 출국 준비 진행률 */}
        <ProgressCard
          title="출국 준비"
          totalCount={departureProgress.totalCount}
          completedCount={departureProgress.completedCount}
          progress={departureProgress.progress}
        />     
        {/* 초기 정착 진행률 */}
        <ProgressCard
          title="초기 정착"
          totalCount={earlyProgress.totalCount}
          completedCount={earlyProgress.completedCount}
          progress={earlyProgress.progress}
        />     
        {/* 정착 이후 진행률 */}
        <ProgressCard
          title="정착 이후"
          totalCount={afterProgress.totalCount}
          completedCount={afterProgress.completedCount}
          progress={afterProgress.progress}
        />     
      </div>
      {/* 체크리스트 카드 */}
      <section className="checklist-card">
        <h2>전체 체크리스트</h2>
        <p className="section-description">
          준비한 항목을 하나씩 체크해 보세요.
        </p>

        <ChecklistSection
          title='출국 준비'
          items={departureItems}
          onToggle={toggleItem}
          onAdd={addItem}
          onUpadate={updateItem}
        />         
        <ChecklistSection
          title='초기 정착'
          items={earlyItems}
          onToggle={toggleItem}
          onAdd={addItem}
          onUpadate={updateItem}          

        />  
        <ChecklistSection
          title='정착 이후'
          items={afterItems}
          onToggle={toggleItem}
          onAdd={addItem}
          onUpadate={updateItem}
        />
      </section>
    </main>
  </div>
);
}
export default App;

