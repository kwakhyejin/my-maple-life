import { useState } from 'react';

function App() {
  const [isChecked, setIsChecked] = useState(false);
  return (
      <div>
        <h1>메이플라이프 🍁</h1>
        <h2>출국 준비</h2>

        <ul>
          <li>
            <label>
              <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(event) => setIsChecked(event.target.checked)}
              />              여권 준비하기
            </label>
            <span>{isChecked ? ' 완료!' : ' 아직 준비 중'}</span>
          </li>
          <li>항공권 예약하기</li>
          <li>워홀 보험 가입하기</li>
        </ul>
      </div>
  );
}
export default App;

