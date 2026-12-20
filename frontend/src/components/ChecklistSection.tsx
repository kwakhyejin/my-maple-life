import type { ChecklistItem } from '../types/checklists';

/*
- onToggle → 전달받을 함수의 Props 이름
- (id: number) → 숫자 타입의 매개변수 하나를 받음
- void → 호출한 쪽에서 반환값을 사용하지 않음
*/
type ChecklistSectionProps = {
    title: string;
    items: ChecklistItem[];
    onToggle: (id: number) => void;
};

function ChecklistSection(props: ChecklistSectionProps) {
  return (
    <section>
        <h2>{props.title}</h2>
        <ul>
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
    </section>
  )  
}export default ChecklistSection;