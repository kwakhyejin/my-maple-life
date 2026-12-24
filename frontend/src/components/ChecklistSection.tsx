import type { ChecklistItem, Step } from '../types/checklists';
import { useState } from 'react';

/*
- onToggle → 전달받을 함수의 Props 이름
- (id: number) → 숫자 타입의 매개변수 하나를 받음
- void → 호출한 쪽에서 반환값을 사용하지 않음
*/
type ChecklistSectionProps = {
    title: Step;
    items: ChecklistItem[];
    onToggle: (id: number) => void;
    onAdd: (step: Step, title: string) => void;
};

function ChecklistSection(props: ChecklistSectionProps) {
    const [title, setTitle] = useState('');

  return (
    <section className="checklist-section" 
             aria-label={props.title}>
        <h2>{props.title}</h2>
        <ul className="checklist-list">
            {props.items.map((item) => (
                <li key ={item.id}>
                    <label>
                        <input 
                            type="checkbox"
                            checked={item.completed}
                            onChange={() => props.onToggle(item.id)}
                        />
                        {item.title}
                    </label>
                    <span>
                        {' '}
                        {item.completed ? '완료!' : '아직 준비 중'}
                    </span>
                </li>
            ))}
        </ul>
        <form
            className="checklist-form"
            onSubmit={(event) => {
                event.preventDefault(); // 제출시 페이지 이동 or 새로고침 동작 막아주는 함수
                
                const trimmedTitle = title.trim();

                if (trimmedTitle === '') {
                    return;
                }
                
                props.onAdd(props.title, trimmedTitle);
                setTitle('');
            }}
        >
        <input
            type="text"
            placeholder='새로운 항목을 입력하세요'
            value={title}
            onChange={(event) => setTitle(event.target.value)}
        />

        <button type="submit">추가</button>
        </form>
    </section>
  )  
}export default ChecklistSection;