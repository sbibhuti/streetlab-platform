
'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Input from '../../components/input/input';
import Button from '../../components/button/button';

interface SignupFormErrors {
    fullName?: string;
    email?: string;
    password?: string;
    terms?: string;
}

export function SignupForm() {
    const router = useRouter();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [errors, setErrors] = useState<SignupFormErrors>({});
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

    function validateForm(): SignupFormErrors {
        const validationErrors: SignupFormErrors = {};

        if (!fullName.trim()) {
            validationErrors.fullName = 'Full name is required.';
        } else if (fullName.trim().length < 2) {
            validationErrors.fullName = 'Please enter your full name.';
        }

        validationErrors.email = validateEmail(email);

        if (!password) {
            validationErrors.password = 'Password is required.';
        } else if (password.length < 8) {
            validationErrors.password =
                'Password must contain at least 8 characters.';
        }

        if (!acceptedTerms) {
            validationErrors.terms =
                'Please accept the Privacy Policy and Terms of Service.';
        }

        return validationErrors;
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setSubmitted(true);

        const validationErrors = validateForm();
        setErrors(validationErrors);

        if (Object.values(validationErrors).some(Boolean)) {
            return;
        }

        // TODO: Connect to FastAPI registration endpoint.
        console.log('Signup form is valid.');
        router.push('/verify-email');
    }

    return (
        <div>
            <h1 className="text-3xl font-bold leading-tight text-(--brand-background)">
                Let's create your account and get started!
            </h1>

            <p className="mt-3 text-sm text-(--brand-background)">
                Create an account to order your favorites and earn rewards.
            </p>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 space-y-5"
            >
                {/* Full name */}
                <Input
                    label="Full name"
                    name="fullName"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    value={fullName}
                    error={submitted ? errors.fullName : undefined}
                    onChange={(event) => {
                        setFullName(event.target.value);

                        if (submitted) {
                            setErrors((previous) => ({
                                ...previous,
                                fullName: !event.target.value.trim()
                                    ? 'Full name is required.'
                                    : event.target.value.trim().length < 2
                                        ? 'Please enter your full name.'
                                        : undefined,
                            }));
                        }
                    }}
                />

                {/* Email */}
                <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="Your email"
                    autoComplete="email"
                    required
                    value={email}
                    error={submitted ? errors.email : undefined}
                    onChange={(event) => {
                        setEmail(event.target.value);

                        if (submitted) {
                            setErrors((previous) => ({
                                ...previous,
                                email: validateEmail(event.target.value),
                            }));
                        }
                    }}
                />

                {/* Password */}
                <div className="relative">
                    <Input
                        label="Password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a password"
                        autoComplete="new-password"
                        required
                        value={password}
                        error={submitted ? errors.password : undefined}
                        className="pr-16"
                        onChange={(event) => {
                            const value = event.target.value;
                            setPassword(value);

                            if (submitted) {
                                setErrors((previous) => ({
                                    ...previous,
                                    password: !value
                                        ? 'Password is required.'
                                        : value.length < 8
                                            ? 'Password must contain at least 8 characters.'
                                            : undefined,
                                }));
                            }
                        }}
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

                {/* Terms and privacy */}
                <div>
                    <label className="flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-surface">
                        <input
                            type="checkbox"
                            checked={acceptedTerms}
                            onChange={(event) => {
                                setAcceptedTerms(event.target.checked);

                                if (submitted) {
                                    setErrors((previous) => ({
                                        ...previous,
                                        terms: event.target.checked
                                            ? undefined
                                            : 'Please accept the Privacy Policy and Terms of Service.',
                                    }));
                                }
                            }}
                            className="mt-0.5 size-4 shrink-0 accent-(--brand-primary)"
                        />

                        <span>
                            I have read the{' '}
                            <Link
                                href="/privacy-policy"
                                className="font-medium text-(--brand-background) hover:underline"
                            >
                                Privacy Policy
                            </Link>{' '}
                            and agree to the{' '}
                            <Link
                                href="/terms"
                                className="font-medium text-(--brand-background) hover:underline"
                            >
                                Terms of Service
                            </Link>.
                        </span>
                    </label>

                    {submitted && errors.terms && (
                        <p role="alert" className="mt-1 text-xs text-red-600">
                            {errors.terms}
                        </p>
                    )}
                </div>

                {/* Create account */}
                <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                >
                    SIGN UP
                </Button>

                {/* Divider */}
                <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-(--brand-surface)" />
                    <span className="text-xs text-(--brand-surface)">OR</span>
                    <div className="h-px flex-1 bg-(--brand-surface)" />
                </div>

                {/* Google signup */}
                <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    disabled
                    className="w-full"
                >
                    <span className="font-bold text-blue-600">G</span>
                    Sign up with Google
                </Button>

                {/* Login navigation */}
                <p className="text-center text-sm text-(--brand-surface)">
                    Already have an account?{' '}
                    <Link
                        href="/signin"
                        className="font-semibold text-base text-(--brand-background) hover:underline"
                    >
                        Sign in
                    </Link>
                </p>
            </form>
        </div>
    );
}
