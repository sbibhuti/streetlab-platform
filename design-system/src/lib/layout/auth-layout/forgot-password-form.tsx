
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Button from '../../components/button/button';
import Input from '../../components/input/input';



export function ForgotPasswordForm() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState<string>();
    const [submitted, setSubmitted] = useState(false);

    function validateEmail(value: string) {
        if (!value.trim()) {
            return 'Email is required.';
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
            return 'Please enter a valid email address.';
        }

        return undefined;
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const validationError = validateEmail(email);
        setError(validationError);

        if (validationError) {
            return;
        }

        // TODO: Connect to FastAPI password reset endpoint.
        // Mock submission for UI development.
        setSubmitted(true);
    }

    if (submitted) {
        return (
            <div className="space-y-5">
                <h1 className="text-3xl font-bold text-(--brand-background)">
                    Check your email
                </h1>

                <p className="text-sm leading-relaxed text-(--brand-secondary)">
                    If an account exists for {email.trim()}, you will
                    receive an email with instructions to reset your
                    password.
                </p>

                <Button
                    type="button"
                    variant="primary"
                    className="w-full"
                    onClick={() => setSubmitted(false)}
                >
                    Try another email
                </Button>

                <Link
                    href="/login"
                    className="block text-center text-sm font-semibold text-(--brand-secondary) hover:underline"
                >
                    Back to Sign In
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-(--brand-background)">
                Forgot your password?
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-(--brand-background)">
                Enter your registered email address and we&apos;ll
                send you instructions to reset your password.
            </p>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 space-y-5"
            >
                <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="Your email"
                    autoComplete="email"
                    required
                    value={email}
                    error={error}
                    onChange={(event) => {
                        const value = event.target.value;
                        setEmail(value);

                        if (error) {
                            setError(validateEmail(value));
                        }
                    }}
                />

                <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                >
                    Send Reset Link
                </Button>

                <p className="text-center text-sm text-(--brand-background)">
                    Remember your password?{' '}
                    <Link
                        href="/signin"
                        className="font-semibold text-base text-(--brand-secondary) hover:underline"
                    >
                        Sign in
                    </Link>
                </p>
            </form>
        </div>
    );
}
