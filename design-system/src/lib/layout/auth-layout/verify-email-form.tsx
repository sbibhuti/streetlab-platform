
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Input from '../../components/input/input';
import Button from '../../components/button/button';

export function VerifyEmailForm() {
    const [code, setCode] = useState('');
    const [error, setError] = useState<string>();
    const [verified, setVerified] = useState(false);
    const [resent, setResent] = useState(false);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!/^\d{6}$/.test(code)) {
            setError('Enter a valid 6-digit verification code.');
            return;
        }

        setError(undefined);

        // TODO: Verify the code using FastAPI.
        // UI preview only.
        setVerified(true);
        setCode('');
    }

    function handleResend() {
        // TODO: Request a new verification code from FastAPI.
        setCode('');
        setError(undefined);
        setResent(true);
    }

    if (verified) {
        return (
            <div className="space-y-5" role="status">
                <h1 className="text-3xl font-bold text-(--brand-background)">
                    Verification preview complete
                </h1>

                <p className="text-sm text-(--brand-secondary)">
                    The code format is valid. No email was verified.
                </p>

                <Link
                    href="/login"
                    className="block font-semibold text-(--brand-primary)"
                >
                    Continue to Sign In
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-(--brand-background)">
                Verify your email
            </h1>

            <p className="mt-3 text-sm text-(--brand-secondary)">
                Enter the 6-digit verification code sent to your email
                address to activate your StreetLab account.
            </p>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 space-y-5"
            >
                <Input
                    label="Verification code"
                    name="verificationCode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="Enter 6-digit code"
                    maxLength={6}
                    required
                    value={code}
                    error={error}
                    onChange={(event) => {
                        setCode(event.target.value.replace(/\D/g, ''));
                        setError(undefined);
                    }}
                />

                <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                >
                    Verify Email
                </Button>

                <div className="text-center text-sm text-(--brand-secondary)">
                    Didn&apos;t receive a code?{' '}
                    <Button
                        type="button"
                        variant='link'
                        size='sm'
                        onClick={handleResend}
                        className="hover:underline pl-1"
                    >
                        Resend code
                    </Button>
                </div>

                {resent && (
                    <p role="status" className="text-sm text-(--brand-secondary)">
                        Resend preview requested. No email was sent.
                    </p>
                )}

                <p className="text-center text-sm">
                    <Link
                        href="/signup"
                        className="font-semibold text-base text-(--brand-secondary) hover:underline"
                    >
                        Back to Sign Up
                    </Link>
                </p>
            </form>
        </div>
    );
}
