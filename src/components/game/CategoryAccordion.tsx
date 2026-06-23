import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

import type { Category } from "@/types/game";

import { ChecklistItem } from "./ChecklistItem";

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
    return (
        <AccordionItem value={category.id}>
            <AccordionTrigger>
                {category.name}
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