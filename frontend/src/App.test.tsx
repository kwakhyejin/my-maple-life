// @vitest-environment jsdom
/* jsdom 환경에서 실행하라는 설정, 주석처럼 생겼지만 Vitest가 읽는 특별한 지시문
  실제 브라우저 창을 열지 않고도 HTML 요소를 만들고 클릭할 수 있게 해.
*/
import { afterEach, describe, expect, test } from 'vitest';
/*Vitest에서 세 함수를 가져옴
- afterEach → 각 테스트가 끝난 뒤 실행할 작업을 지정해.
- expect → 결과가 예상과 맞는지 확인해.
- test → 테스트 하나를 정의해.
*/

import { cleanup, render, screen, within } from '@testing-library/react';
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
import type { Step } from './types/checklists';


afterEach(cleanup);


// 테스트1. 여권 체크시 항공권은 체크되지 않는지 확인
/*
async: 비동기 작업을 처리하는 함수 함수 안에서 await 사용할수 있게 해줌
        작업 종료시 Promise반환함. Vitest는 그걸보고 클릭과 검사까지 끝났는지 알수 있다
await : async만 붙였다고 모든 작업을 자동으로 기다리지 않음. 기다려야할 작업 앞에 await을 적는다.
*/
// 1. 체크리스트 
describe('Checking and unchecking items', () => {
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

});

// 2. 진행률 계산
describe('Progress calculation', () => {
  // 테스트 3. 전체 준비 진행률 
  test('updates progress when a checklist item is checked and unchecked', async () => {

    // Given
    const user = userEvent.setup();
    render(<App />);
  
    const passport = screen.getByRole('checkbox',{
    name : '여권 준비하기',
    });

    // const progress = getProgressBar('전체 준비 진행률');
    expect(passport).not.toBeChecked();
    //expect(progress).toHaveAttribute('value','0'); // toHaveAttribute속성값 확인 함수
    expectProgress(0, 0, 0, 0);


    
    // When 
    await user.click(passport);

    // Then
    expect(passport).toBeChecked(); // 추가
    //expect(progress).toHaveAttribute('value','13'); // toHaveAttribute속성값 확인 함수
    expectProgress(13, 25, 0, 0);

    // When (다시 클릭)
    await user.click(passport);

    // Then (체크해제 되고 값 0 이 됨)
    expect(passport).not.toBeChecked();
    expectProgress(0, 0, 0, 0);

  });


  // 테스트 4. 전체 체크 및 해제시 전체 진행률 변경
  test('updates progress when all checklist items are checked everything and unchecked', async () => {
    // Given
    const user = userEvent.setup();
    render(<App />);
  
    const checkboxes = screen.getAllByRole('checkbox'); // * 화면에 있는 모든 체크박스 배열로 가져오기
    //const progress = getProgressBar('전체 준비 진행률');

    // When 
    for (const checkbox of checkboxes) {
      await user.click(checkbox);
    } // forEach는 비동기 콜백의 완료를 기다리지 않으므로
    // 순차적으로 클릭하기 위해 for...of 사용 

    // Then
    checkboxes.forEach((checkbox) => expect(checkbox).toBeChecked()); // 검증은 forEach 사용가능.
    //expect(progress).toHaveAttribute('value','100'); // toHaveAttribute속성값 확인 함수
    expectProgress(100, 100, 100, 100);


  // 다시 체크해제 
  // When 
    for (const checkbox of checkboxes) {
      await user.click(checkbox);
    } // forEach는 비동기 콜백의 완료를 기다리지 않으므로
    // 순차적으로 클릭하기 위해 for...of 사용 

    // then
    checkboxes.forEach((checkbox) => expect(checkbox).not.toBeChecked()); // 검증은 forEach 사용가능.
    //expect(progress).toHaveAttribute('value','0');
    expectProgress(0, 0, 0, 0);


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
    // const totalProgress = getProgressBar('전체 준비 진행률');
    // const departureProgress = getProgressBar('출국 준비');
    // const earlyProgress = getProgressBar('초기 정착');
    // const afterProgress = getProgressBar('정착 이후');

    // When
    // 3. 여권 준비하게 체크박스 클릭
    await user.click(passport);

    // Then
    // 4. 전체준비 진행률 13% , 출국 준비 25%, 초기정착 0, 정착 이후0
      // expect(totalProgress).toHaveAttribute('value','13');
      // expect(departureProgress).toHaveAttribute('value','25');
      // expect(earlyProgress).toHaveAttribute('value','0');
      // expect(afterProgress).toHaveAttribute('value','0'); 
      expectProgress(13, 25, 0, 0);
  })

});
/*crud 테스트 코드 작성*/

  describe('Adding checklist items', () => {
    // 1. 정상적인 항목 추가
    test('adds a new item only to the selected step', async () => {

      const user = userEvent.setup();
      render(<App />);
      // Given
      // 출국 준비 영역 찾기
      const departureSection = getSection('출국 준비');

      // 출국 준비 영역 안에서 입력창 찾기
      const input = within(departureSection).getByRole('textbox');

      // 출국 준비 영역 안에서 추가 버튼 찾기
      const addButton = within(departureSection).getByRole('button', {
        name: '추가'
      });

      // when
      await user.type(input, '국제운전면허증 발급하기');
      await user.click(addButton);

      // then
      const newItem = within(departureSection).getByRole('checkbox', {
        name: '국제운전면허증 발급하기',
      });

      expect(newItem).toBeInTheDocument();// 화면에 존재하는지 확인
      expect(newItem).not.toBeChecked();  // 미완료 상태인지 확인
      expect(input).toHaveValue('');  // 값이 비었는지 확인

      const earlySection = getSection('초기 정착');

      const afterSection = getSection('정착 이후');

      expect(
        within(earlySection).queryByRole('checkbox',{
          name: '국제운전면허증 발급하기',
        }) // queryByRole 요소가 없을때 오류 발생 queryByRole 요소 없으면 null반환함
      ).not.toBeInTheDocument();  // 화면에 존재하지 않는지 확인


      expect(
        within(afterSection).queryByRole('checkbox',{
          name: '국제운전면허증 발급하기',
        })
      ).not.toBeInTheDocument();

    });

    // 2. 유효성 검사(빈문자열 입력, 공백만 입력, 기존 항목 개수 유지)
    test('does not add an item when the input is empty or whitespace', async () => {
      // Given
      const user = userEvent.setup();
      render(<App />);

      // 출국 준비 영역 찾기
      const departureSection = getSection('출국 준비');

        // 출국 준비 영역 안에서 입력창 찾기
      const input = within(departureSection).getByRole('textbox');

      // 출국 준비 영역 안에서 추가 버튼 찾기
      const addButton = within(departureSection).getByRole('button', {
        name: '추가'
      });

      // 기존 체크박스 개수 저장
      const beforeCount = within(departureSection).getAllByRole('checkbox').length;

      // When -빈 문자열 상태에서 추가 버튼 클릭
      await user.click(addButton);

      // Then - 기존 항목 개수 유지
      expect(within(departureSection).getAllByRole('checkbox')).toHaveLength(beforeCount);

      // When - 공백만 입력하고 추가 버튼 클릭
      await user.type(input, ' ');
      await user.click(addButton);

      // Then - 기존 항목 개수 유지
      expect(within(departureSection).getAllByRole('checkbox'))
        .toHaveLength(beforeCount);

    });

    // 3. 진행률 계산
    /*  1. 최초에 모든 단계 0%인지 확인
        2. 출국 준비 단계에서 여권 준비하기 체크후 전체 진행률 13%, 출국준비 25%, 나머지 단계 0%인지 확인
        3. 출국 준비 단계에 항목 추가후 전체 진행률 11%, 출국준비20%, 나머지 0% 인지 확인 */
    test('recalculates progress when a new item is added', async () => {
      // 1-1. Given
      const user = userEvent.setup();
      render(<App />);

      // 1-2. 진행률 바 4개 각각 찾기
      const totalProgress = getProgressBar('전체 준비 진행률');
      const departureProgress = getProgressBar('출국 준비');
      const earlyProgress = getProgressBar('초기 정착');
      const afterProgress = getProgressBar('정착 이후');


      // 1-3. Then - 최초 0%인지 확인 
      // expect(totalProgress).toHaveAttribute('value','0');
      // expect(departureProgress).toHaveAttribute('value','0');
      // expect(earlyProgress).toHaveAttribute('value','0');
      // expect(afterProgress).toHaveAttribute('value','0');    
      expectProgress(0, 0, 0, 0);


      // 2-1. Given 여권 준비하기 체크
      const passport = screen.getByRole('checkbox',{
      name : '여권 준비하기',
      });

      // 2-2. When 여권 준비하기 클릭
      await user.click(passport);

      // 2-3. Then 전체준비 진행률 13% , 출국 준비 25%, 초기정착 0, 정착 이후0
      expect(totalProgress).toHaveAttribute('value','13');
      expect(departureProgress).toHaveAttribute('value','25');
      expect(earlyProgress).toHaveAttribute('value','0');
      expect(afterProgress).toHaveAttribute('value','0');    
      expectProgress(13, 25, 0, 0);

      // 3-1. Given 
      const departureSection = getSection('출국 준비');

      
      const input = within(departureSection).getByRole('textbox');
      const addButton = within(departureSection).getByRole('button', {
        name: '추가'
      });

      // 3-2. when
      await user.type(input, '국제운전면허증 발급하기');
      await user.click(addButton);

      // 3-3. Then
      // expect(totalProgress).toHaveAttribute('value','11');
      // expect(departureProgress).toHaveAttribute('value','20');
      // expect(earlyProgress).toHaveAttribute('value','0');
      // expect(afterProgress).toHaveAttribute('value','0');    
      expectProgress(11, 20, 0, 0);


    });

})

// 수정기능 테스트
describe('Editing checklist items', () => {

  test('update the title and keep completion status and progressbar', async () => {
      // 1. 제목 변경후 저장
      // 1-1. Given
      const user = userEvent.setup();
      render(<App />);
      // Given
      // 출국 준비 영역 찾기
      const departureSection = getSection('출국 준비');

      // 출국 준비 영역 안에서 입력창 찾기
      const input = within(departureSection).getByRole('textbox');

      // 출국 준비 영역 안에서 추가 버튼 찾기
      const addButton = within(departureSection).getByRole('button', {
        name: '추가'
      });
      // 항목 추가함.
      await user.type(input, '국제운전면허증 발급하기');
      await user.click(addButton);
      
      // 추가한 항목의 체크박스 
      const newItem = within(departureSection).getByRole('checkbox', {
        name: '국제운전면허증 발급하기',
      });
      // 체크박스 클릭
      await user.click(newItem);
     
      // 수정 전 완료 상태 및 진행률 확인
      expect(newItem).toBeChecked();
      expectProgress(11, 20, 0, 0);

      // when
      const editButton = within(departureSection).getByRole('button', {
        name: '수정'
      });
      await user.click(editButton);

      const saveButton = within(departureSection).getByRole('button', {
        name: '저장'
      });

      const editInput = within(departureSection).getByRole('textbox', {
        name: '항목 제목 수정'
      });

      expect(editInput).toHaveValue('국제운전면허증 발급하기');
      await user.clear(editInput);
      await user.type(editInput, '면허따기');
      await user.click(saveButton);
        
      // Then
      const updatedItem = within(departureSection).getByRole('checkbox', {
        name: '면허따기',
      });

      expect(within(departureSection).queryByRole('checkbox', {
      name: '국제운전면허증 발급하기',
       })).not.toBeInTheDocument();
      expect(updatedItem).toBeInTheDocument();
      expect(updatedItem).toBeChecked();
      expectProgress(11, 20, 0, 0);
      
    });


test('keeps the original title when editing is cancelled', async () => {
    // 1. 제목 변경후 취소버튼
    // 1-1. Given
    const user = userEvent.setup();
    render(<App />);
    // Given
    // 출국 준비 영역 찾기
    const departureSection = getSection('출국 준비');

    // 출국 준비 영역 안에서 입력창 찾기
    const input = within(departureSection).getByRole('textbox');

    // 출국 준비 영역 안에서 추가 버튼 찾기
    const addButton = within(departureSection).getByRole('button', {
      name: '추가'
    });
    // 항목 추가함.
    await user.type(input, '국제운전면허증 발급하기');
    await user.click(addButton);

    // 추가한 항목의 체크박스 
    const newItem = within(departureSection).getByRole('checkbox', {
      name: '국제운전면허증 발급하기',
    });
    // 체크박스 클릭
    await user.click(newItem);
    
    // 수정 전 완료 상태 및 진행률 확인
    expect(newItem).toBeChecked();
    expectProgress(11, 20, 0, 0);

    // When: 제목을 바꾼 뒤 취소
    const editButton = within(departureSection).getByRole('button', {
      name: '수정'
    });
    await user.click(editButton);

    const cancelButton = within(departureSection).getByRole('button', {
      name: '취소'
    });

    const editInput = within(departureSection).getByRole('textbox', {
      name: '항목 제목 수정'
    });

    expect(editInput).toHaveValue('국제운전면허증 발급하기');
    await user.clear(editInput);
    await user.type(editInput, '면허따기');
    
    expect(editInput).toHaveValue('면허따기'); // 추가

    await user.click(cancelButton);

    // Then: 기존 제목과 완료 상태 유지
    // 없어야 하는것들은 queryByRole 사용
    // 있어야 하는 것들은 getByRole을 사용
    // originalItem 재선언한 이유는 취소 후에도 useState로 관리하는 상태값이 변하므로 리렌더링됨.
    const originalItem = within(departureSection).getByRole('checkbox', {
      name: '국제운전면허증 발급하기',
    });

    expect(originalItem).toBeInTheDocument();

    // 변경하려던 제목이 존재하지 않는지 확인
    expect(
      within(departureSection).queryByRole('checkbox',{
        name: '면허따기',
      })
    ).not.toBeInTheDocument();

    // 수정 입력창이 사라졌는지 확인
    expect(
      within(departureSection).queryByRole('textbox', {
            name: '항목 제목 수정'
          })
    ).not.toBeInTheDocument();

    // 완료 상태 및 진행률 유지
    expect(originalItem).toBeChecked();
    expectProgress(11, 20, 0, 0);

  });


//test('keeps the original title when the edited title is empty', async () => {
// 빈 문자 or 공백 문자열 유효성 검사
test.each([
  { label: 'empty', value: ''},
  { label: 'whitespace only', value: '   '}
])('keeps the original title when the edited title is $label', async({ value }) => {

    // 1-1. Given
    const user = userEvent.setup();
    render(<App />);
    // Given
    // 출국 준비 영역 찾기
    const departureSection = getSection('출국 준비');

    // 출국 준비 영역 안에서 입력창 찾기
    const input = within(departureSection).getByRole('textbox');

    // 출국 준비 영역 안에서 추가 버튼 찾기
    const addButton = within(departureSection).getByRole('button', {
      name: '추가'
    });
    // 항목 추가함.
    await user.type(input, '국제운전면허증 발급하기');
    await user.click(addButton);

    // When: 기존 제목을 지우고 저장 시도
    const editButton = within(departureSection).getByRole('button', {
      name: '수정'
    });
    await user.click(editButton);

    const saveButton = within(departureSection).getByRole('button', {
        name: '저장'
      });

    const cancelButton = within(departureSection).getByRole('button', {
        name: '취소'
      });

    const editInput = within(departureSection).getByRole('textbox', {
      name: '항목 제목 수정'
    });

    expect(editInput).toHaveValue('국제운전면허증 발급하기');
    await user.clear(editInput);

    if(value !== '') {
      await user.type(editInput, value);
    }
    
    expect(editInput).toHaveValue(value);
    await user.click(saveButton);

    // Then 
    // 수정 모드가 유지 되는지 확인
    expect(
      within(departureSection).getByRole('textbox', {
        name: '항목 제목 수정',
      })
    ).toHaveValue(value); 
    await user.click(cancelButton);
   
    // 수정 입력창이 사라졌는지 확인
    expect(
      within(departureSection).queryByRole('textbox', {
            name: '항목 제목 수정'
          })
    ).not.toBeInTheDocument();

    const originalItem = within(departureSection).getByRole('checkbox', {
      name: '국제운전면허증 발급하기',
    });

    expect(originalItem).toBeInTheDocument();

  });

  // 기본 제공 항목들은 수정버튼 없는지 확인
  test('does not edit when the basic list', async () => {
    
    // Given
    render(<App />);
   
    // 기본 체크리스트 8개가 표시되는지 확인
    //expect(screen.getAllByRole('checkbox')).toHaveLength(8);
    const checkboxes = screen.getAllByRole('checkbox');

    expect(checkboxes).toHaveLength(8);

    // Then
    // 수정 버튼이 하나도 없는지 확인
    expect(
      screen.queryAllByRole('button', { name: '수정'})
    ).toHaveLength(0);

  })

})
















// 공통함수 영역
// 단계별 영역 찾기
function getSection(step: Step) {
  return screen.getByRole('region', {name: step});
}

// 진행률 바 찾기
function getProgressBar(name: Step | '전체 준비 진행률') {
  return screen.getByRole('progressbar',{ name });
}

// 진행률 검증하기
function expectProgress(
  total: number,
  departure: number,
  early: number,
  after: number
) {
  expect(getProgressBar('전체 준비 진행률'))
    .toHaveAttribute('value', String(total));

  expect(getProgressBar('출국 준비'))
    .toHaveAttribute('value', String(departure));

  expect(getProgressBar('초기 정착'))
    .toHaveAttribute('value', String(early));

  expect(getProgressBar('정착 이후'))
    .toHaveAttribute('value', String(after));
}
