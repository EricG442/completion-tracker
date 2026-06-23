import { Checkbox } from "@/components/ui/checkbox";

interface Props {
    id: string;
    title: string;
    checked: boolean;
    onToggle: (id: string) => void;
}

export function ChecklistItem({
    id,
    title,
    checked,
    onToggle,
}: Props) {
    return (
        <div className="flex items-center gap-3">
            <Checkbox
                checked={checked}
                onCheckedChange={() => onToggle(id)}
            />
            <span>{title}</span>
        </div>
    );
}