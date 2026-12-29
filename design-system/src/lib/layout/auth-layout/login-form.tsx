'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import Button from '../../components/button/button';
import Input from '../../components/input/input';

interface LoginFormErrors {
    email?: string;
    password?: string;
}

export function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [errors, setErrors] = useState<LoginFormErrors>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [submitted, setSubmitted] = useState(false);

    function validateEmail(value: string) {
        if (!value.trim()) {
            return 'Email is required.';
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return 'Please enter a valid email address.';
        }

        return undefined;
    }

    function validatePassword(value: string) {
        if (!value) {
            return 'Password is required.';
        }

        return undefined;
    }

    function validateForm(): LoginFormErrors {
        return {
            email: validateEmail(email),
            password: validatePassword(password),
        };
    }

    function handleBlur(field: 'email' | 'password') {
        setTouched((previous) => ({
            ...previous,
            [field]: true,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]:
                field === 'email'
                    ? validateEmail(email)
                    : validatePassword(password),
        }));
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setSubmitted(true);
        setTouched({
            email: true,
            password: true,
        });

        const validationErrors = validateForm();
        setErrors(validationErrors);

        if (Object.values(validationErrors).some(Boolean)) {
            return;
        }

        // TODO: Connect to FastAPI authentication endpoint.
        console.log('Login form is valid.');
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-(--brand-background)">
                Welcome back!
            </h1>

            <p className="mt-2 text-sm text-(--brand-background)">
                Sign in to order your favorite food and earn rewards.
            </p>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 space-y-5"
            >
                {/* Email */}
                <Input
                    label="Email"
                    type="email"
                    name="email"
                    placeholder="Your email"
                    autoComplete="email"
                    required
                    value={email}
                    error={
                        submitted || touched.email
                            ? errors.email
                            : undefined
                    }
                    onChange={(event) => {
                        const value = event.target.value;
                        setEmail(value);

                        if (submitted || touched.email) {
                            setErrors((previous) => ({
                                ...previous,
                                email: validateEmail(value),
                            }));
                        }
                    }}
                    onBlur={() => handleBlur('email')}
                />

                {/* Password */}
                <div className="relative">
                    <Input
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Your password"
                        autoComplete="current-password"
                        required
                        value={password}
                        error={
                            submitted || touched.password
                                ? errors.password
                                : undefined
                        }
                        className="pr-16"
                        onChange={(event) => {
                            const value = event.target.value;
                            setPassword(value);

                            if (submitted || touched.password) {
                                setErrors((previous) => ({
                                    ...previous,
                                    password: validatePassword(value),
                                }));
                            }
                        }}
                        onBlur={() => handleBlur('password')}
                    />

                    <button
                        type="button"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        aria-pressed={showPassword}
                        onClick={() => setShowPassword((previous) => !previous)}
                        className="absolute right-3 top-9 text-sm font-medium text-gray-500 hover:text-gray-900"
                    >
                        {showPassword ? 'Hide' : 'Show'}
                    </button>
                </div>

                {/* Forgot password */}
                <div className="flex justify-end">
                    <Link
                        href="/forgot-password"
                        className="text-sm text-(--brand-secondary) hover:underline"
                    >
                        Forgot password?
                    </Link>
                </div>

                {/* Login button */}
                <Button
                    type='submit'
                    variant="link"
                    size='lg'
                    className='uppercase w-full'
                >
                    Sign In
                </Button>

                {/* Divider */}
                <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-(--brand-background)" />
                    <span className="text-sm text-(--brand-text-muted)">OR</span>
                    <div className="h-px flex-1 bg-(--brand-background)" />
                </div>

                {/* Google login */}
                <Button
                    type="button"
                    disabled
                    variant="secondary"
                    aria-label="Google sign-in"
                    onClick={() =>
                        console.log("login")
                    }
                    className="w-full text-(--brand-background)"
                >
                    Sign in with Google
                </Button>
                {/* Signup navigation */}
                <p className="text-center text-sm text-(--brand-secondary)">
                    Don&apos;t have an account?{' '}
                    <Link
                        href="/signup"
                        className="font-medium text-(--brand-surface) hover:underline"
                    >
                        Sign up
                    </Link>
                </p>
            </form>
        </div>
    );
}