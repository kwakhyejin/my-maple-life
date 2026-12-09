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


// 테스트1. 여권준비하게 체크박스 클릭시, 완료로 변경되는지 테스트 
test('여권 준비하기를 체크하면 완료 문구가 표시된다', async () => {
  // 1. App 화면을 준비
  render(<App />);
  const user = userEvent.setup();

  // 2. 처음에는 준비 중인지 확인
  expect(screen.getByText('아직 준비 중')).toBeInTheDocument();

  // 3. 여권 체크박스를 클릭
  await user.click(
    screen.getByRole('checkbox', { name: '여권 준비하기' })
  );

  // 4. 완료 문구로 바뀌었는지 확인
  expect(screen.getByText('완료!')).toBeInTheDocument();
});



// 테스트2. 여권준비하게 체크박스 클릭시, 완료로 변경 이후 재클릭시 아직 준비 중으로 변경되는지 테스트

test('체크했다가 해제하면 아직 준비 중이 표시된다', async () => {
      // 1. App 화면을 준비
  render(<App />);
  const user = userEvent.setup();

  // 2. 처음에는 준비 중인지 확인
  expect(screen.getByText('아직 준비 중')).toBeInTheDocument();

  // 3. 여권 체크박스를 클릭
  await user.click(
    screen.getByRole('checkbox', { name: '여권 준비하기' })
  );

    // 4. 완료 문구 테스트  
    expect(screen.getByText('완료!')).toBeInTheDocument();

    // 3. 다시 여권 체크박스를 클릭
  await user.click(
    screen.getByRole('checkbox', { name: '여권 준비하기' })
  );

    // 5. 아직 준비 중으로 문구 변경됐는지 확인하기
    expect(screen.getByText('아직 준비 중')).toBeInTheDocument();

});