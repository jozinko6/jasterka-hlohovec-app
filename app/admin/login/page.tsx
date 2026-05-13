"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginAction, undefined);

  return (
    <main className="grid min-h-screen place-items-center bg-cream px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Prihlásenie do administrácie</CardTitle>
          <CardDescription>Prístup pre admina, manažéra, kuchyňu a rozvoz.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" name="email" type="email" defaultValue="admin@jasterka.local" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Heslo</Label>
              <Input id="password" name="password" type="password" defaultValue="Admin12345!" required />
            </div>
            {state?.error ? <p className="text-sm text-destructive">{state.error}</p> : null}
            <Button className="w-full bg-accent-cta text-white hover:bg-accent-cta/90" disabled={pending}>
              {pending ? "Prihlasujem..." : "Prihlásiť"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
