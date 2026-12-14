import { User2Icon } from "lucide-react";

// One reusable card. Its content comes from props supplied by CardTable.
function Card({ title, value, description }) {
    return (
        <div className="shadow-lg rounded-lg border p-4">
            <div className="flex justify-between items-center mb-3">
                <User2Icon size={20} />
                <h2 className="font-bold">{title}</h2>
            </div>
            <h1 className="font-bold text-2xl">{value}</h1>
            <p className="text-sm text-gray-600">{description}</p>
        </div>
    );
}

export default Card;
