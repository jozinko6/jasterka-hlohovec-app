"use client";

import { Button } from "@/components/ui/button";

export function PrintButton({ children = "Tlačiť" }: { children?: React.ReactNode }) {
  return (
    <Button type="button" variant="outline" onClick={() => window.print()}>
      {children}
    </Button>
  );
}
