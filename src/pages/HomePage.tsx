import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function HomePage() {
    return (
        <div className="container mx-auto p-8">
            <h1 className="mb-8 text-4xl font-bold">Game Checklist App</h1>

            <div className="grid gap-4">
                <Card className="cursor-pointer transition hover:scale-[1.02]">
                    <CardContent className="p-6">
                        <h2 className="text-xl font-bold">The Last of Us Part II Remastered</h2>

                        <Progress value={42} />

                        <p className="text-sm text-muted-foreground">
                            42% Complete
                        </p>
                    </CardContent>
                </Card>

                <Card className="cursor-pointer transition hover:scale-[1.02]">
                    <CardContent className="p-6">
                        <h2 className="text-xl font-bold">Resident Evil 2 Remake</h2>

                        <Progress value={75} />

                        <p className="text-sm text-muted-foreground">
                            75% Complete
                        </p>
                    </CardContent>
                </Card>

                <Card className="cursor-pointer transition hover:scale-[1.02]">
                    <CardContent className="p-6">
                        <h2 className="text-xl font-bold">Resident Evil Requiem</h2>

                        <Progress value={100} />

                        <p className="text-sm text-muted-foreground">
                            100% Complete
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}