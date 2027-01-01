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
    onUpadate: (id: number, title: string) => void;
};

function ChecklistSection(props: ChecklistSectionProps) {
// 새로운 항목의 입력값 관리
const [title, setTitle] = useState('');

// 현재 수정 중인 항목의 ID 관리
const [editingId, setEditingId] = useState<number | null>(null);

// 수정 입력창에 입력된 제목 관리
const [editingTitle, setEditingTitle] = useState('');   

  return (
    <section className="checklist-section" 
             aria-label={props.title}>
        <h2>{props.title}</h2>
        <ul className="checklist-list">
            {props.items.map((item) => (
                <li key ={item.id}>
                    {editingId === item.id ? (
                        // 수정 모드
                        <>
                            <input 
                                type="text" className="edit-input"
                                value={editingTitle}
                                onChange={(event) => setEditingTitle(event.target.value)}
                                aria-label="항목 제목 수정"
                            />
                            <button 
                                type="button" className="btn-save"
                                onClick={() => {
                                    const trimmedTitle = editingTitle.trim();

                                    if (trimmedTitle === '') {
                                        return;
                                    }

                                    props.onUpadate(item.id, trimmedTitle);

                                    setEditingId(null);
                                    setEditingTitle('');
                                }}
                            >
                                저장
                            </button>
                            <button
                                type="button" className="btn-cancel"
                                onClick={() => {
                                    setEditingId(null);
                                    setEditingTitle('');
                                }}
                            >
                            취소
                            </button>
                        </>
                    ) : (
                        // 일반 모드
                    <>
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
                        {item.templateId === null && (
                            <button type="button" className="btn-edit"
                                    onClick={() => {
                                        setEditingId(item.id);
                                        setEditingTitle(item.title);
                                    }}>
                                수정
                            </button>
                        )}
                    </span>
                    </>
                )}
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