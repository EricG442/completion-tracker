import { tlou2 } from "@/data/tlou2";

import { Progress } from "@/components/ui/progress";
import { Accordion } from "@/components/ui/accordion";
import { CategoryAccordion } from "@/components/game/CategoryAccordion";
import { Button } from "@/components/ui/button";

import { useState, useEffect } from "react";

export function GamePage() {
    const game = tlou2;
    const STORAGE_KEY = `${game.id}-progress`;
    const [completedItems, setCompletedItems] = 
        useState<Record<string, boolean>>({});

    useEffect(() => {
        const savedProgress = localStorage.getItem(STORAGE_KEY);
        if (savedProgress) {
            setCompletedItems(JSON.parse(savedProgress));
        }
    }, [game.id]);

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(completedItems)
        );
    }, [completedItems, game.id]);

    const toggleItem = (itemId: string) => {
        setCompletedItems((prevState) => ({
            ...prevState,
            [itemId]: !prevState[itemId],
        }));
    };

    const resetProgress = () => {
        setCompletedItems({});
    };

    const totalItems = game.categories.reduce(
        (total, category) =>
            total + category.items.length,
        0
    );

    const completedCount = Object.values(
        completedItems
    ).filter(Boolean).length;

    const progress =
        totalItems === 0
            ? 0
            : Math.round((completedCount / totalItems) * 100);

    return (
        <>
        <div className="container mx-auto max-w-4xl p-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold">
                    The Last of Us Part II Remastered
                </h1>

                <p className="mt-2 text-muted-foreground">
                    {completedCount} / {totalItems} collectibles found
                </p>
            </div>

            <div className="mb-8">
                <p className="mb-2 text-muted-foreground">
                    {progress}% Complete
                </p>
                <Progress value={progress} />
            </div>

            <Button
                variant="destructive"
                onClick={resetProgress}
            >
                Reset Progress
            </Button>
        </div>

            <Accordion 
                type="multiple" 
                className="w-full"
            >
                {game.categories.map((category) => (
                    <CategoryAccordion 
                        key={category.id}
                        category={category}
                        completedItems={completedItems}
                        onToggle={toggleItem}
                    />
                ))}
            </Accordion>
        </>
    )
}