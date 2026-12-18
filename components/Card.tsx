type CardProps = {
    title: string;
    text: string;
};

export function Card({ title, text }: CardProps) {
    return (
        <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="mb-1.5 text-[17px] font-semibold">{title}</h3>
            <p className="text-muted">{text}</p>
        </div>
    );
}
