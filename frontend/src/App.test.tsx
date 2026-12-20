// @vitest-environment jsdom
/* jsdom 환경에서 실행하라는 설정, 주석처럼 생겼지만 Vitest가 읽는 특별한 지시문
  실제 브라우저 창을 열지 않고도 HTML 요소를 만들고 클릭할 수 있게 해.
*/
import { afterEach, expect, test } from 'vitest';
/*Vitest에서 세 함수를 가져옴
- afterEach → 각 테스트가 끝난 뒤 실행할 작업을 지정해.
- expect → 결과가 예상과 맞는지 확인해.
- test → 테스트 하나를 정의해.
*/

import { cleanup, render, screen } from '@testing-library/react';
/*
React 화면을 테스트할 때 사용할 함수와 객체를 가져와.
- cleanup → 테스트에서 띄운 컴포넌트를 정리해.
- render → 테스트 환경에 컴포넌트를 띄워.
- screen → 띄운 화면에서 글자나 체크박스를 찾을 때 사용해.
*/

import userEvent from '@testing-library/user-event';
// 사용자가 하는 클릭이나 입력을 흉내 내는 도구

import '@testing-library/jest-dom/vitest';
import App from './App';

afterEach(cleanup);


// 테스트1. 여권 체크시 항공권은 체크되지 않는지 확인
/*
async: 비동기 작업을 처리하는 함수 함수 안에서 await 사용할수 있게 해줌
        작업 종료시 Promise반환함. Vitest는 그걸보고 클릭과 검사까지 끝났는지 알수 있다
await : async만 붙였다고 모든 작업을 자동으로 기다리지 않음. 기다려야할 작업 앞에 await을 적는다.
*/
test('여권만 체크하면 항공권은 체크되지 않는다', async () => {
  // 1. App 화면을 준비
  render(<App />);
  const user = userEvent.setup();

  // 2. 이름으로 체크박스 찾기
  const passport = screen.getByRole('checkbox',{
    name : '여권 준비하기',
  });

  const flight = screen.getByRole('checkbox',{
    name : '항공권 예약하기',
  });

  //  3. 처음에는 둘다 체크되지 않았는지 확인
  expect(passport).not.toBeChecked();
  expect(flight).not.toBeChecked();

  // 4. 여권체크박스만 클릭
  await user.click(passport);

  // 5. 여권만 체크되고 항공권 그대로인지 확인
  expect(passport).toBeChecked();
  expect(flight).not.toBeChecked();

});



// 테스트2. 여권을 체크했다가 해제해도 항공권은 체크되지 않는지 확인 테스트
test('여권을 체크했다가 해제해도 항공권은 체크되지 않는다', async () => {
      // 1. App 화면을 준비
  render(<App />);
  const user = userEvent.setup();


  // 2. 이름으로 체크박스 찾기
  const passport = screen.getByRole('checkbox',{
    name : '여권 준비하기',
  });

  const flight = screen.getByRole('checkbox',{
    name : '항공권 예약하기',
  });

  //  3. 처음에는 둘다 체크되지 않았는지 확인
  expect(passport).not.toBeChecked();
  expect(flight).not.toBeChecked();

  // 4. 여권체크박스만 클릭
  await user.click(passport);

  // 5. 여권만 체크되고 항공권 그대로인지 확인
  expect(passport).toBeChecked();
  expect(flight).not.toBeChecked();

  // 6. 여권 체크박스를 다시 클릭해서 해제
  await user.click(passport);


  // 7. 여권과 항공권 모두 체크되지 않았는지 확인
  expect(passport).not.toBeChecked();
  expect(flight).not.toBeChecked();

});

// 테스트 3. 전체 준비 진행률 
test('updates progress when a checklist item is checked and unchecked', async () => {

  // Given
  const user = userEvent.setup();
  render(<App />);
 
  const passport = screen.getByRole('checkbox',{
  name : '여권 준비하기',
  });

  const progress = screen.getByRole('progressbar',{
    name : '전체 준비 진행률'
  });
  expect(passport).not.toBeChecked();
  expect(progress).toHaveAttribute('value','0'); // toHaveAttribute속성값 확인 함수

  // When 
  await user.click(passport);

  // Then
  expect(passport).toBeChecked(); // 추가
  expect(progress).toHaveAttribute('value','13'); // toHaveAttribute속성값 확인 함수

  // When (다시 클릭)
  await user.click(passport);

  // Then (체크해제 되고 값 0 이 됨)
  expect(passport).not.toBeChecked();
  expect(progress).toHaveAttribute('value','0'); // toHaveAttribute속성값 확인 함수

});


// 테스트 4. 전체 준비 진행률 
test('updates progress when all checklist items are checked everything and unchecked', async () => {
  // Given
  const user = userEvent.setup();
  render(<App />);
 
  const checkboxes = screen.getAllByRole('checkbox'); // * 화면에 있는 모든 체크박스 배열로 가져오기
  const progress = screen.getByRole('progressbar', {
    name : '전체 준비 진행률',
  });

  // When 
  for (const checkbox of checkboxes) {
    await user.click(checkbox);
  } // forEach는 비동기 콜백의 완료를 기다리지 않으므로
  // 순차적으로 클릭하기 위해 for...of 사용 

  // Then
  checkboxes.forEach((checkbox) => expect(checkbox).toBeChecked()); // 검증은 forEach 사용가능.
  expect(progress).toHaveAttribute('value','100'); // toHaveAttribute속성값 확인 함수


 // 다시 체크해제 
 // When 
  for (const checkbox of checkboxes) {
    await user.click(checkbox);
  } // forEach는 비동기 콜백의 완료를 기다리지 않으므로
  // 순차적으로 클릭하기 위해 for...of 사용 

  // then
  checkboxes.forEach((checkbox) => expect(checkbox).not.toBeChecked()); // 검증은 forEach 사용가능.
  expect(progress).toHaveAttribute('value','0');

});

// test5. 단계별 진행률 독립성 확인
//시나리오. 출국준비 단계 - 여권준비하기만 체크한 상황
test('updates only the overall and relevant step progress', async () => {
  const user = userEvent.setup();
  render(<App />);
  // Given
  // 1. 여권 준비하기 체크박스 찾기
  const passport = screen.getByRole('checkbox',{
  name : '여권 준비하기',
  });
  
  // 2. 진행률 바 4개 각각 찾기
  const totalProgress = screen.getByRole('progressbar', {
    name : '전체 준비 진행률',
  });
  const departureProgress = screen.getByRole('progressbar', {
    name : '출국 준비',
  });
  const earlyProgress = screen.getByRole('progressbar', {
    name : '초기 정착',
  });
  const afterProgress = screen.getByRole('progressbar', {
    name : '정착 이후',
  });

  // When
  // 3. 여권 준비하게 체크박스 클릭
  await user.click(passport);

  // Then
  // 4. 전체준비 진행률 13% , 출국 준비 25%, 초기정착 0, 정착 이후0
    expect(totalProgress).toHaveAttribute('value','13');
    expect(departureProgress).toHaveAttribute('value','25');
    expect(earlyProgress).toHaveAttribute('value','0');
    expect(afterProgress).toHaveAttribute('value','0');    
})