import Card from "./Card";

// This component receives the cards array through props.
// .map() creates one reusable Card component for every object in the array.
function CardTable({ cards }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
            {cards.map((card) => (
                <Card
                    key={card.id}
                    title={card.title}
                    value={card.value}
                    description={card.description}
                />
            ))}
        </div>
    );
}

export default CardTable;
