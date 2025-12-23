import { Button } from "@/components/ui/button";
import { Smartphone } from "lucide-react";

const TEGButton = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-primary/10 via-background to-primary/10">
      <div className="container mx-auto px-4 text-center">
        <Button
          asChild
          size="lg"
          className="gap-2 text-lg px-8 py-6 rounded-full shadow-elevated hover:shadow-lg transition-all"
        >
          <a href="/teg-app">
            <Smartphone className="w-5 h-5" />
            TEG
          </a>
        </Button>
        <p className="mt-3 text-sm text-muted-foreground">
          Click to explore our T-TEG Mobile App
        </p>
      </div>
    </section>
  );
};

export default TEGButton;
