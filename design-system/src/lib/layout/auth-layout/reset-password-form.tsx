'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Input from '../../components/input/input';
import Button from '../../components/button/button';

interface ResetPasswordErrors {
    password?: string;
    confirmPassword?: string;
}

export function ResetPasswordForm() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPasswords, setShowPasswords] = useState(false);
    const [errors, setErrors] = useState<ResetPasswordErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [success, setSuccess] = useState(false);

    function validate(): ResetPasswordErrors {
        const nextErrors: ResetPasswordErrors = {};

        if (!password) {
            nextErrors.password = 'New password is required.';
        } else if (password.length < 8) {
            nextErrors.password = 'Password must contain at least 8 characters.';
        }

        if (!confirmPassword) {
            nextErrors.confirmPassword = 'Please confirm your password.';
        } else if (confirmPassword !== password) {
            nextErrors.confirmPassword = 'Passwords do not match.';
        }

        return nextErrors;
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitted(true);

        const nextErrors = validate();
        setErrors(nextErrors);

        if (Object.values(nextErrors).some(Boolean)) {
            return;
        }

        // UI preview only. Replace with the FastAPI reset request
        // and show success only after the server confirms the reset.
        setPassword('');
        setConfirmPassword('');
        setSuccess(true);
    }

    if (success) {
        return (
            <div className="space-y-5" role="status">
                <h1 className="text-3xl font-bold text-gray-950">
                    Reset preview complete
                </h1>

                <p className="text-sm text-gray-600">
                    The form passed validation. No password was changed.
                </p>

                <Link
                    href="/login"
                    className="block text-sm font-semibold text-(--brand-primary) hover:underline"
                >
                    Back to Sign In
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-(--brand-background)">
                Create a new password
            </h1>

            <p className="mt-3 text-sm text-(--brand-secondary)">
                Enter and confirm your new password below.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <Input
                    label="New password"
                    name="password"
                    type={showPasswords ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Enter new password"
                    required
                    value={password}
                    error={errors.password}
                    helperText="Use at least 8 characters."
                    onChange={(event) => {
                        setPassword(event.target.value);
                        if (submitted) setErrors({});
                    }}
                />

                <div className='relative'>
                    <Input
                        label="Confirm password"
                        name="confirmPassword"
                        type={showPasswords ? 'text' : 'password'}
                        autoComplete="new-password"
                        placeholder="Confirm new password"
                        required
                        value={confirmPassword}
                        error={errors.confirmPassword}
                        onChange={(event) => {
                            setConfirmPassword(event.target.value);
                            if (submitted) setErrors({});
                        }}
                    />

                    <Button
                        type="button"
                        variant='link'
                        size='sm'
                        aria-pressed={showPasswords}
                        aria-label={showPasswords ? 'Hide password' : 'Show password'}
                        onClick={() => setShowPasswords((previous) => !previous)}
                        className="absolute right-3 top-8 text-sm font-medium text-(--brand-text) hover:text-(--brand-text-muted)"
                    >
                        {showPasswords ? 'Hide' : 'Show'}
                    </Button>
                </div>

                <Button type="submit" size="lg" className="w-full">
                    Reset Password
                </Button>

                <p className="text-center text-sm text-(--brand-background)">
                    <Link
                        href="/signin"
                        className="font-semibold text-base text-(--brand-secondary) hover:underline"
                    >
                        Back to Sign In
                    </Link>
                </p>
            </form>
        </div>
    );
}