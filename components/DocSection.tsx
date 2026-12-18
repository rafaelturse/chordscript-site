type DocSectionProps = {
    title: string;
    text: string;
};

export function DocSection({ title, text }: DocSectionProps) {
    return (
        <section>
            <h2 className="mt-8 mb-2 text-xl font-bold">{title}</h2>
            <p className="leading-relaxed">{text}</p>
        </section>
    );
}
