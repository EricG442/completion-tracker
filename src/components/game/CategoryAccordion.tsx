import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import type { Category } from "@/types/game";
import { ChecklistItem } from "./ChecklistItem";
import { Progress } from "@/components/ui/progress";

interface Props {
    category: Category;
    completedItems: Record<string, boolean>;
    onToggle: (itemId: string) => void;
}

export function CategoryAccordion({ 
    category,
    completedItems,
    onToggle,
}: Props) {
    const completedCount = category.items.filter(
        (item) => completedItems[item.id]
    ).length;

    const totalCount = category.items.length;

    return (
        <AccordionItem value={category.id}>
            <AccordionTrigger>
                <div className="flex w-full items-center justify-between pr-4">
                    <span>
                        {category.name}

                        <Progress 
                            value={(completedCount / totalCount) * 100}
                        />
                    </span>

                    <span>
                        {completedCount}/{totalCount}
                    </span>
                </div>
            </AccordionTrigger>
            <AccordionContent>
                {category.items.map((item) => (
                    <ChecklistItem 
                        key={item.id}
                        id={item.id}
                        title={item.name}
                        checked={completedItems[item.id]}
                        onToggle={onToggle}
                    />
                ))}
            </AccordionContent>
        </AccordionItem>
    )
}