"use client";

import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
  const { user, signInAsAdmin, signInAsUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Welcome to PharmaFind</CardTitle>
          <CardDescription>
            Please select a role to sign in.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button onClick={signInAsAdmin} className="w-full" size="lg">
            <Shield className="mr-2 h-5 w-5" />
            Sign in as Admin
          </Button>
          <Button onClick={signInAsUser} className="w-full" variant="secondary" size="lg">
            <User className="mr-2 h-5 w-5" />
            Sign in as User
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
