type ProgressCard = {
    title: string;
    progress: number;
    completedCount: number;
    totalCount: number;
};

function ProgressCard(props: ProgressCard) {
    return (
        <section className="progress-card">
            <h2>{props.title}</h2>
            <strong>{props.progress}</strong>
            <p>{props.completedCount} / {props.totalCount} 완료</p>
            <progress 
                aria-label ={props.title}
                value={props.progress} 
                max={100} />
        </section>
    );
}

export default ProgressCard;