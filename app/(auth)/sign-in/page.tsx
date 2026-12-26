import React from 'react'
import Image from "next/image";
import type { Metadata } from 'next';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldSet,
} from "@/components/ui/field";
import Link from 'next/link';
import { GithubSignInForm } from '@/features/auth/components/github-sign-in-form';



export const metadata: Metadata = {
    title: "Sign in",
    description: "Sign in to ReviewPilot Code Reviewer with your GitHub account.",
};

type SignInPageProps = {
    searchParams: Promise<{ callbackUrl?: string }>;
};


const SignInPage = async ({ searchParams }: SignInPageProps) => {
    const { callbackUrl } = await searchParams;
    return (
        <Card className="border-border/80 shadow-sm text-center">
            <CardHeader className="flex flex-col items-center text-center">
                <div className="mb-6 flex justify-center align-center bg-red-900 w-fit rounded-full overflow-hidden">
                    <Image
                        src="/Favicon_Icon.png"
                        alt="ReviewPilot"
                        width={70}
                        height={70}
                        priority
                        className="text-foreground"
                    />
                </div>
                <CardTitle className="text-base">Sign in to ReviewPilot</CardTitle>
                <CardDescription>
                    Connect your GitHub account to start reviewing pull requests automatically.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <FieldSet>
                    <FieldGroup>
                        <Field>
                            <GithubSignInForm callbackUrl={callbackUrl} />
                            <FieldDescription className="text-center">
                                We only request read access to repository metadata and write access to post PR review comments. You can revoke access anytime.
                            </FieldDescription>
                        </Field>
                    </FieldGroup>
                </FieldSet>
            </CardContent>
        </Card>
    )
}

export default SignInPage