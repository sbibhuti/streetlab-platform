'use client';

import { useCallback, useState } from 'react';

import {
    BrandProvider,
    Button,
    Container,
    Input,
    Select,
    Typography,
    brands,
    Alert,
    Badge,
    Progress,
    Skeleton,
    Spinner,
    Tooltip,
    Toast,
    Breadcrumbs,
    DropdownMenu,
    Tabs,
    Accordion,
    Avatar,
    Card,
    Dialog,
    Drawer,
    Popover,
    Textarea,
    Checkbox,
    RadioGroup,
    Switch,
    DatePicker,
    FileUpload,
    Rating,
    CommandPalette,
    type CommandItem,
    type ToastVariant,
    type BrandName,
    Separator,
} from '@streetlab-platform/design-system';


import { CalendarDate } from '@internationalized/date';

export default function Showcase() {
    const [activeBrand, setActiveBrand] =
        useState<BrandName>('streetlab');
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedAction, setSelectedAction] = useState('None');
    const [feedback, setFeedback] = useState('');
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [orderType, setOrderType] = useState('delivery');
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [selectedDate, setSelectedDate] = useState<CalendarDate | null>(null);
    const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
    const [rating, setRating] = useState(3.5);
    const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
    const [commandFeedback, setCommandFeedback] = useState('');
    const [toast, setToast] = useState<{
        variant: ToastVariant;
        title: string;
        description: string;
    } | null>(null);

    const closeToast = useCallback(() => {
        setToast(null);
    }, []);

    const commandItems: CommandItem[] = [
        {
            id: 'dashboard',
            label: 'Go to Dashboard',
            description: 'Navigate to the dashboard',
            group: 'Navigation',
            onSelect: () => setCommandFeedback('Dashboard command selected'),
        },
        {
            id: 'settings',
            label: 'Open Settings',
            description: 'Manage your preferences',
            group: 'Navigation',
            onSelect: () => setCommandFeedback('Settings command selected'),
        },
        {
            id: 'profile',
            label: 'View Profile',
            description: 'View your account information',
            group: 'Account',
            onSelect: () => setCommandFeedback('Profile command selected'),
        },
        {
            id: 'disabled',
            label: 'Disabled Command',
            description: 'This command cannot be selected',
            group: 'Other',
            disabled: true,
            onSelect: () => setCommandFeedback('This should not execute'),
        },
    ];

    return (
        <BrandProvider brand={activeBrand}>
            <main className="min-h-screen bg-slate-50 text-slate-900">
                {/* Header */}
                <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
                    <Container size="xl">
                        <div className="flex min-h-16 flex-wrap items-center justify-between gap-4 py-3">
                            <div>
                                <p className="text-lg font-bold tracking-tight">
                                    StreetLab
                                </p>
                                <p className="text-xs text-slate-500">
                                    Design System / Components
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm text-slate-500">
                                    Brand theme
                                </span>

                                {(Object.keys(brands) as BrandName[]).map((brand) => (
                                    <button
                                        key={brand}
                                        onClick={() => setActiveBrand(brand)}
                                        aria-pressed={activeBrand === brand}
                                        className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${activeBrand === brand
                                            ? 'border-slate-900 bg-slate-900 text-white'
                                            : 'border-slate-200 bg-white hover:bg-slate-100'
                                            }`}
                                    >
                                        {brands[brand].name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </Container>
                </header>

                <Container size="xl">
                    <div className="space-y-12 py-10">

                        {/* Introduction */}
                        <section className="space-y-3">
                            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                                Component Library
                            </p>

                            <Typography variant="h1">
                                Design System Showcase
                            </Typography>

                            <Typography variant="body">
                                A centralized collection of reusable, accessible,
                                and theme-aware UI components for the StreetLab
                                platform and its restaurant brands.
                            </Typography>
                        </section>

                        {/* Foundations */}
                        <section className="space-y-5">
                            <div className="border-b pb-3">
                                <Typography variant="h2">
                                    01. Foundations
                                </Typography>
                                <p className="mt-1 text-sm text-slate-500">
                                    Typography and brand theme foundations.
                                </p>
                            </div>

                            <div className="grid gap-5 md:grid-cols-2">
                                <div className="rounded-xl border bg-white p-6">
                                    <p className="mb-5 text-sm font-semibold text-slate-500">
                                        Typography Scale
                                    </p>

                                    <div className="space-y-4">
                                        <Typography variant="h1">
                                            Heading One
                                        </Typography>
                                        <Typography variant="h2">
                                            Heading Two
                                        </Typography>
                                        <Typography variant="h3">
                                            Heading Three
                                        </Typography>
                                        <Typography variant="body">
                                            Body text example for regular content.
                                        </Typography>
                                    </div>
                                </div>

                                <div className="rounded-xl border bg-white p-6">
                                    <p className="mb-5 text-sm font-semibold text-slate-500">
                                        Active Brand
                                    </p>

                                    <Typography variant="h2">
                                        {brands[activeBrand].name}
                                    </Typography>

                                    <p className="mt-2 text-sm text-slate-500">
                                        Current theme preview.
                                    </p>

                                    <div className="mt-6 flex flex-wrap gap-3">
                                        <Button>Primary Action</Button>
                                        <Button variant="secondary">
                                            Secondary
                                        </Button>
                                        <Button variant="outline">
                                            Outline
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Actions */}
                        <section className="space-y-5">
                            <div className="border-b pb-3">
                                <Typography variant="h2">
                                    02. Actions
                                </Typography>
                                <p className="mt-1 text-sm text-slate-500">
                                    Buttons and interactive actions.
                                </p>
                            </div>

                            <div className="rounded-xl border bg-white p-6">
                                <p className="mb-5 text-sm font-semibold text-slate-500">
                                    Button Variants
                                </p>

                                <div className="flex flex-wrap items-center gap-4">
                                    <Button>Primary</Button>
                                    <Button variant="secondary">
                                        Secondary
                                    </Button>
                                    <Button variant="outline">
                                        Outline
                                    </Button>
                                </div>
                            </div>
                        </section>


                        {/* Feedback Components */}
                        <section className="space-y-5">
                            <div className="border-b pb-3">
                                <Typography variant="h2">
                                    04. Feedback Components
                                </Typography>
                                <p className="mt-1 text-sm text-slate-500">
                                    Status indicators, notifications, loading states,
                                    and user feedback.
                                </p>
                            </div>

                            {/* Badges */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Badge Variants</h3>

                                <div className="flex flex-wrap items-center gap-3">
                                    <Badge>Default</Badge>
                                    <Badge variant="primary">Primary</Badge>
                                    <Badge variant="success">Success</Badge>
                                    <Badge variant="warning">Warning</Badge>
                                    <Badge variant="danger">Danger</Badge>
                                    <Badge variant="info">Information</Badge>
                                </div>

                                <div className="border-t pt-4 space-y-3">
                                    <p className="text-sm text-slate-500">Badge Sizes</p>

                                    <div className="flex flex-wrap items-center gap-3">
                                        <Badge size="sm" variant="primary">Small</Badge>
                                        <Badge size="md" variant="primary">Medium</Badge>
                                        <Badge size="lg" variant="primary">Large</Badge>
                                        <Badge pill variant="success">Pill Badge</Badge>
                                    </div>
                                </div>
                            </div>

                            {/* Alerts */}
                            <div className="rounded-xl border bg-white p-6 space-y-4">
                                <h3 className="font-semibold">Alert Variants</h3>

                                <Alert variant="success" title="Success">
                                    Your order has been successfully placed.
                                </Alert>

                                <Alert variant="error" title="Error">
                                    Something went wrong while processing your request.
                                </Alert>

                                <Alert variant="warning" title="Warning">
                                    Your session is about to expire.
                                </Alert>

                                <Alert variant="info" title="Information">
                                    New updates are available for your application.
                                </Alert>

                                <Alert
                                    variant="success"
                                    title="Dismissible Alert"
                                    dismissible
                                >
                                    You can dismiss this notification using the close button.
                                </Alert>
                            </div>

                            {/* Progress */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Progress Indicators</h3>

                                <Progress
                                    label="Primary Progress"
                                    value={75}
                                    showValue
                                />

                                <Progress
                                    label="Success Progress"
                                    value={100}
                                    variant="success"
                                    showValue
                                />

                                <Progress
                                    label="Warning Progress"
                                    value={45}
                                    variant="warning"
                                    showValue
                                />

                                <Progress
                                    label="Danger Progress"
                                    value={25}
                                    variant="danger"
                                    showValue
                                />

                                <div className="space-y-3">
                                    <p className="text-sm text-slate-500">Progress Sizes</p>
                                    <Progress value={60} size="sm" />
                                    <Progress value={60} size="md" />
                                    <Progress value={60} size="lg" />
                                </div>

                                <div className="space-y-2">
                                    <p className="text-sm text-slate-500">
                                        Indeterminate Progress
                                    </p>
                                    <Progress indeterminate />
                                </div>
                            </div>

                            {/* Spinners */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Loading Spinners</h3>

                                <div className="flex flex-wrap items-center gap-10">
                                    <div className="flex flex-col items-center gap-2">
                                        <Spinner size="sm" />
                                        <span className="text-xs text-slate-500">Small</span>
                                    </div>

                                    <div className="flex flex-col items-center gap-2">
                                        <Spinner size="md" />
                                        <span className="text-xs text-slate-500">Medium</span>
                                    </div>

                                    <div className="flex flex-col items-center gap-2">
                                        <Spinner size="lg" />
                                        <span className="text-xs text-slate-500">Large</span>
                                    </div>
                                </div>
                            </div>

                            {/* Skeletons */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Skeleton Loading</h3>

                                <div className="space-y-3">
                                    <p className="text-sm text-slate-500">Text Skeleton</p>
                                    <Skeleton variant="text" width="60%" />
                                    <Skeleton variant="text" width="90%" />
                                    <Skeleton variant="text" width="75%" />
                                </div>

                                <div className="flex items-center gap-4">
                                    <Skeleton
                                        variant="circular"
                                        width={48}
                                        height={48}
                                    />

                                    <div className="flex-1 space-y-2">
                                        <Skeleton variant="text" width="40%" />
                                        <Skeleton variant="text" width="70%" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <p className="text-sm text-slate-500">
                                        Rectangular Skeleton
                                    </p>

                                    <Skeleton
                                        variant="rectangular"
                                        width="100%"
                                        height={120}
                                    />
                                </div>
                            </div>

                            {/* Tooltips */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Tooltip Placements</h3>

                                <div className="flex flex-wrap items-center justify-center gap-8 py-8">
                                    <Tooltip content="Tooltip displayed at the top" placement="top">
                                        <span className="cursor-pointer rounded-lg border px-4 py-2 text-sm">
                                            Top
                                        </span>
                                    </Tooltip>

                                    <Tooltip content="Tooltip displayed at the bottom" placement="bottom">
                                        <span className="cursor-pointer rounded-lg border px-4 py-2 text-sm">
                                            Bottom
                                        </span>
                                    </Tooltip>

                                    <Tooltip content="Tooltip displayed on the left" placement="left">
                                        <span className="cursor-pointer rounded-lg border px-4 py-2 text-sm">
                                            Left
                                        </span>
                                    </Tooltip>

                                    <Tooltip content="Tooltip displayed on the right" placement="right">
                                        <span className="cursor-pointer rounded-lg border px-4 py-2 text-sm">
                                            Right
                                        </span>
                                    </Tooltip>
                                </div>
                            </div>

                            {/* Toasts */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Toast Notifications</h3>

                                <p className="text-sm text-slate-500">
                                    Click a button to trigger a notification.
                                </p>

                                <div className="flex flex-wrap gap-3">
                                    <Button
                                        onClick={() =>
                                            setToast({
                                                variant: 'success',
                                                title: 'Success!',
                                                description: 'Your changes have been saved.',
                                            })
                                        }
                                    >
                                        Success Toast
                                    </Button>

                                    <Button
                                        variant="secondary"
                                        onClick={() =>
                                            setToast({
                                                variant: 'error',
                                                title: 'Something went wrong',
                                                description: 'Please try again.',
                                            })
                                        }
                                    >
                                        Error Toast
                                    </Button>

                                    <Button
                                        variant="outline"
                                        onClick={() =>
                                            setToast({
                                                variant: 'warning',
                                                title: 'Warning',
                                                description: 'Please review your information.',
                                            })
                                        }
                                    >
                                        Warning Toast
                                    </Button>

                                    <Button
                                        variant="outline"
                                        onClick={() =>
                                            setToast({
                                                variant: 'info',
                                                title: 'New notification',
                                                description: 'You have received an update.',
                                            })
                                        }
                                    >
                                        Info Toast
                                    </Button>
                                </div>
                            </div>
                        </section>

                        {/* Command Palette */}
                        <section className="space-y-6">
                            <div>
                                <Typography variant="h2">Command Palette</Typography>
                                <p className="text-sm text-(--brand-text-muted)">
                                    Search and execute commands using a keyboard-friendly interface.
                                </p>
                            </div>

                            <div className="rounded-xl border border-(--brand-border) p-6 space-y-4">
                                <p className="text-sm text-(--brand-text-muted)">
                                    Open the command palette to explore available commands.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setCommandFeedback('');
                                        setIsCommandPaletteOpen(true);
                                    }}
                                    className="flex w-full items-center justify-between rounded-lg border border-(--brand-border) bg-(--brand-background) px-4 py-3 text-sm hover:border-(--brand-primary)"
                                >
                                    <span>Search commands...</span>
                                    <span className="text-xs text-(--brand-text-muted)">
                                        Ctrl + K
                                    </span>
                                </button>

                                {commandFeedback && (
                                    <p className="text-sm text-(--brand-primary)" role="status">
                                        {commandFeedback}
                                    </p>
                                )}

                                <CommandPalette
                                    commands={commandItems}
                                    isOpen={isCommandPaletteOpen}
                                    onOpenChange={setIsCommandPaletteOpen}
                                    placeholder="Search commands..."
                                    emptyMessage="No matching commands found."
                                />
                            </div>
                        </section>

                        {/* Separator */}
                        <section className="space-y-6">
                            <div>
                                <Typography variant="h2">Separator</Typography>
                                <Typography variant="body">
                                    Visual dividers for separating content horizontally and vertically.
                                </Typography>
                            </div>

                            <div className="rounded-xl border border-(--brand-border) p-6 space-y-6">
                                <div className="space-y-3">
                                    <Typography variant="h3">Horizontal</Typography>
                                    <Typography variant="body">Content above</Typography>
                                    <Separator />
                                    <Typography variant="body">Content below</Typography>
                                </div>

                                <div className="space-y-3">
                                    <Typography variant="h3">Spacing variants</Typography>

                                    <div>
                                        <Typography variant="small">None</Typography>
                                        <Separator spacing="none" />
                                    </div>

                                    <div>
                                        <Typography variant="small">Small</Typography>
                                        <Separator spacing="sm" />
                                    </div>

                                    <div>
                                        <Typography variant="small">Medium</Typography>
                                        <Separator spacing="md" />
                                    </div>

                                    <div>
                                        <Typography variant="small">Large</Typography>
                                        <Separator spacing="lg" />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Typography variant="h3">Vertical</Typography>

                                    <div className="flex h-12 items-center gap-4">
                                        <Typography variant="body">Overview</Typography>
                                        <Separator orientation="vertical" />
                                        <Typography variant="body">Settings</Typography>
                                        <Separator orientation="vertical" />
                                        <Typography variant="body">Activity</Typography>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Typography variant="h3">Decorative</Typography>
                                    <Typography variant="body">First content</Typography>
                                    <Separator decorative />
                                    <Typography variant="body">Second content</Typography>
                                </div>
                            </div>
                        </section>

                        {/* Form Elements */}
                        <section className="space-y-5">
                            <div className="border-b pb-3">
                                <Typography variant="h2">
                                    03. Form Elements
                                </Typography>
                                <p className="mt-1 text-sm text-slate-500">
                                    Form controls, validation, and user input.
                                </p>
                            </div>

                            <div className="grid gap-6 rounded-xl border bg-white p-6 md:grid-cols-2">
                                <Input
                                    label="Email Address"
                                    type="email"
                                    placeholder="Enter your email"
                                    helperText="Use your registered email address."
                                    required
                                />

                                <Input
                                    label="Phone Number"
                                    type="tel"
                                    placeholder="Enter your phone number"
                                />

                                <Input
                                    label="Customer ID"
                                    placeholder="Customer ID"
                                    disabled
                                />

                                <Input
                                    label="Invalid Email"
                                    type="email"
                                    placeholder="Enter email"
                                    error="Please enter a valid email address."
                                />

                                <Select
                                    label="Select Restaurant"
                                    placeholder="Choose a restaurant"
                                    options={[
                                        { label: 'StreetLab', value: 'streetlab' },
                                        { label: 'Burger House', value: 'burger-house' },
                                        { label: 'Green Bowl', value: 'green-bowl' },
                                    ]}
                                    helperText="Choose your preferred restaurant."
                                    required
                                />

                                <Select
                                    label="Delivery Location"
                                    placeholder="Select delivery location"
                                    options={[
                                        { label: 'Bhubaneswar', value: 'bhubaneswar' },
                                        { label: 'Cuttack', value: 'cuttack' },
                                    ]}
                                    error="Please select a delivery location."
                                />
                            </div>
                        </section>

                        {/* Advanced Form Components */}
                        <section className="space-y-6">
                            <h2 className="text-2xl font-semibold">
                                Advanced Form Components
                            </h2>

                            {/* Textarea */}
                            <div className="space-y-3">
                                <h3 className="text-lg font-medium">Textarea</h3>

                                <Textarea
                                    label="Feedback"
                                    placeholder="Enter your feedback..."
                                    helperText="Maximum 250 characters."
                                    value={feedback}
                                    onChange={(event) => setFeedback(event.target.value)}
                                    maxLength={250}
                                />

                                <p className="text-sm text-gray-500">
                                    {feedback.length}/250 characters
                                </p>
                            </div>

                            {/* Checkbox */}
                            <div className="space-y-3">
                                <h3 className="text-lg font-medium">Checkbox</h3>

                                <Checkbox
                                    label="Accept terms and conditions"
                                    checked={termsAccepted}
                                    onChange={(event) => setTermsAccepted(event.target.checked)}
                                />

                                <Checkbox
                                    label="Disabled checkbox"
                                    disabled
                                />
                            </div>

                            {/* Radio Group */}
                            <div className="space-y-3">
                                <h3 className="text-lg font-medium">Radio Group</h3>

                                <RadioGroup
                                    label="Order type"
                                    value={orderType}
                                    onChange={setOrderType}
                                    orientation="horizontal"
                                    options={[
                                        { label: 'Delivery', value: 'delivery' },
                                        { label: 'Pickup', value: 'pickup' },
                                        { label: 'Dine in', value: 'dine-in' },
                                    ]}
                                />
                            </div>

                            {/* Switch */}
                            <div className="space-y-3">
                                <h3 className="text-lg font-medium">Switch</h3>

                                <Switch
                                    label="Enable notifications"
                                    checked={notificationsEnabled}
                                    onChange={(event) =>
                                        setNotificationsEnabled(event.target.checked)
                                    }
                                />
                                <p>
                                    Notifications: {notificationsEnabled ? 'Enabled' : 'Disabled'}
                                </p>

                                <Switch label="Disabled switch" disabled />
                            </div>

                            {/* Date Picker */}
                            <div className="space-y-3">
                                <h3 className="text-lg font-medium">Date Picker</h3>

                                <DatePicker
                                    label="Select a date"
                                    value={selectedDate}
                                    onChange={(date) =>
                                        setSelectedDate(
                                            date ? new CalendarDate(date.year, date.month, date.day) : null
                                        )
                                    }
                                    helperText="Choose a date from the calendar."
                                />

                                <p className="text-sm text-gray-500">
                                    Selected date: {selectedDate?.toString() ?? 'None'}
                                </p>
                            </div>

                            {/* File Upload */}
                            <div className="space-y-3">
                                <h3 className="text-lg font-medium">File Upload</h3>

                                <FileUpload
                                    label="Upload images or PDF files"
                                    accept="image/*,.pdf"
                                    multiple
                                    maxSize={5 * 1024 * 1024}
                                    onFilesChange={setUploadedFiles}
                                />

                                <p className="text-sm text-gray-500">
                                    Selected files: {uploadedFiles.length}
                                </p>
                            </div>

                            {/* Rating */}
                            <div className="space-y-3">
                                <h3 className="text-lg font-medium">Rating</h3>

                                <Rating
                                    label="Rate your experience"
                                    value={rating}
                                    onChange={setRating}
                                    precision={0.5}
                                    max={5}
                                />

                                <p className="text-sm text-gray-500">
                                    Rating: {rating} / 5
                                </p>

                                <Rating
                                    label="Read-only rating"
                                    value={4.5}
                                    precision={0.5}
                                    readOnly
                                />
                            </div>
                        </section>

                        {/* Navigation Components */}
                        <section id="showcase" className="space-y-5">
                            <div className="border-b pb-3">
                                <Typography variant="h2">
                                    05. Navigation Components
                                </Typography>
                                <p className="mt-1 text-sm text-slate-500">
                                    Accessible navigation, content switching, and action menus.
                                </p>
                            </div>

                            {/* Breadcrumbs */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Breadcrumbs</h3>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <p className="text-sm text-slate-500">Default Separator</p>

                                        <Breadcrumbs
                                            items={[
                                                { id: 'home', label: 'Home', href: '#showcase' },
                                                { id: 'products', label: 'Products', href: '#showcase' },
                                                { id: 'details', label: 'Product Details' },
                                            ]}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-sm text-slate-500">Custom Separator</p>

                                        <Breadcrumbs
                                            separator=">"
                                            items={[
                                                { id: 'dashboard', label: 'Dashboard', href: '#showcase' },
                                                { id: 'settings', label: 'Settings', href: '#showcase' },
                                                { id: 'profile', label: 'Profile' },
                                            ]}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-sm text-slate-500">Custom React Separator</p>

                                        <Breadcrumbs
                                            separator={<span className="text-slate-400">→</span>}
                                            items={[
                                                { id: 'account', label: 'Account', href: '#showcase' },
                                                { id: 'preferences', label: 'Preferences', href: '#showcase' },
                                                { id: 'notifications', label: 'Notifications' },
                                            ]}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Tabs — Controlled Selection</h3>

                                <Tabs
                                    aria-label="Product information"
                                    value={activeTab}
                                    onChange={setActiveTab}
                                    items={[
                                        {
                                            id: 'overview',
                                            label: 'Overview',
                                            content: (
                                                <div className="rounded-lg bg-slate-50 p-5 space-y-2">
                                                    <h4 className="font-semibold">Product Overview</h4>
                                                    <p className="text-sm text-slate-600">
                                                        Explore the product details, features, and
                                                        available information.
                                                    </p>
                                                </div>
                                            ),
                                        },
                                        {
                                            id: 'features',
                                            label: 'Features',
                                            content: (
                                                <div className="rounded-lg bg-slate-50 p-5 space-y-2">
                                                    <h4 className="font-semibold">Product Features</h4>
                                                    <p className="text-sm text-slate-600">
                                                        Explore reusable components, accessibility,
                                                        responsive layouts, and theming.
                                                    </p>
                                                </div>
                                            ),
                                        },
                                        {
                                            id: 'reviews',
                                            label: 'Reviews',
                                            content: (
                                                <div className="rounded-lg bg-slate-50 p-5 space-y-2">
                                                    <h4 className="font-semibold">Customer Reviews</h4>
                                                    <p className="text-sm text-slate-600">
                                                        View customer feedback and product ratings.
                                                    </p>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />

                                <p className="text-xs text-slate-500">
                                    Currently selected tab: {activeTab}
                                </p>
                            </div>

                            {/* Default tabs */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Tabs — Default Selection</h3>

                                <Tabs
                                    defaultValue="account"
                                    aria-label="Account settings"
                                    items={[
                                        {
                                            id: 'account',
                                            label: 'Account',
                                            content: <p className="text-sm">Manage your account details.</p>,
                                        },
                                        {
                                            id: 'security',
                                            label: 'Security',
                                            content: <p className="text-sm">Manage your security preferences.</p>,
                                        },
                                        {
                                            id: 'billing',
                                            label: 'Billing',
                                            content: <p className="text-sm">Manage billing information.</p>,
                                        },
                                        {
                                            id: 'disabled',
                                            label: 'Disabled',
                                            disabled: true,
                                            content: <p>This tab is disabled.</p>,
                                        },
                                    ]}
                                />
                            </div>

                            {/* Vertical tabs */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Vertical Tabs</h3>

                                <Tabs
                                    orientation="vertical"
                                    aria-label="Dashboard sections"
                                    items={[
                                        {
                                            id: 'analytics',
                                            label: 'Analytics',
                                            content: (
                                                <div className="rounded-lg bg-slate-50 p-5">
                                                    <h4 className="font-semibold">Analytics Dashboard</h4>
                                                    <p className="mt-2 text-sm text-slate-600">
                                                        Monitor application performance and business metrics.
                                                    </p>
                                                </div>
                                            ),
                                        },
                                        {
                                            id: 'customers',
                                            label: 'Customers',
                                            content: (
                                                <div className="rounded-lg bg-slate-50 p-5">
                                                    <h4 className="font-semibold">Customer Management</h4>
                                                    <p className="mt-2 text-sm text-slate-600">
                                                        Manage your customer information.
                                                    </p>
                                                </div>
                                            ),
                                        },
                                        {
                                            id: 'orders',
                                            label: 'Orders',
                                            content: (
                                                <div className="rounded-lg bg-slate-50 p-5">
                                                    <h4 className="font-semibold">Order Management</h4>
                                                    <p className="mt-2 text-sm text-slate-600">
                                                        Review and manage orders.
                                                    </p>
                                                </div>
                                            ),
                                        },
                                    ]}
                                />
                            </div>

                            {/* Dropdown Menu */}
                            <div className="rounded-xl border bg-white p-6 space-y-5">
                                <h3 className="font-semibold">Dropdown Menu</h3>

                                <p className="text-sm text-slate-500">
                                    Select an action to see the interaction.
                                </p>

                                <div className="flex flex-wrap items-center gap-4">
                                    <DropdownMenu
                                        trigger="Actions"
                                        aria-label="Product actions"
                                        items={[
                                            {
                                                id: 'edit',
                                                label: 'Edit Product',
                                                icon: '✏️',
                                                onAction: () => setSelectedAction('Edit Product'),
                                            },
                                            {
                                                id: 'duplicate',
                                                label: 'Duplicate',
                                                icon: '📋',
                                                onAction: () => setSelectedAction('Duplicate'),
                                            },
                                            {
                                                id: 'archive',
                                                label: 'Archive',
                                                icon: '📦',
                                                disabled: true,
                                            },
                                            {
                                                id: 'delete',
                                                label: 'Delete Product',
                                                icon: '🗑️',
                                                onAction: () => setSelectedAction('Delete Product'),
                                            },
                                        ]}
                                    />

                                    <DropdownMenu
                                        trigger="More Options"
                                        placement="bottom start"
                                        items={[
                                            {
                                                id: 'share',
                                                label: 'Share',
                                                onAction: () => setSelectedAction('Share'),
                                            },
                                            {
                                                id: 'export',
                                                label: 'Export',
                                                onAction: () => setSelectedAction('Export'),
                                            },
                                        ]}
                                    />

                                    <DropdownMenu
                                        trigger="Disabled Menu"
                                        items={[]}
                                        disabled
                                    />
                                </div>

                                <div className="rounded-lg bg-slate-50 p-4">
                                    <p className="text-sm text-slate-500">
                                        Last selected action
                                    </p>
                                    <p className="mt-1 font-semibold">
                                        {selectedAction}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Layout & Overlays */}
                        <section className="space-y-8">
                            <div>
                                <Typography variant="h2">Layout & Overlays</Typography>
                                <Typography variant="body">
                                    Reusable content containers, user identity, and interactive overlays.
                                </Typography>
                            </div>

                            {/* Cards */}
                            <div className="space-y-4">
                                <Typography variant="h3">Cards</Typography>

                                <div className="grid gap-4 md:grid-cols-3">
                                    <Card
                                        title="Basic Card"
                                        description="A simple card with a title and description."
                                    >
                                        <p className="text-sm text-(--brand-text-muted)">
                                            Card content goes here. Use cards to group related information.
                                        </p>
                                    </Card>

                                    <Card
                                        title="Card with Footer"
                                        description="An example with a footer."
                                        footer={
                                            <span className="text-sm text-(--brand-text-muted)">
                                                Last updated today
                                            </span>
                                        }
                                    >
                                        <p className="text-sm">
                                            This card demonstrates optional footer content.
                                        </p>
                                    </Card>

                                    <Card
                                        header={
                                            <div>
                                                <p className="font-semibold">Custom Header</p>
                                                <p className="text-sm text-(--brand-text-muted)">
                                                    Custom header content
                                                </p>
                                            </div>
                                        }
                                        padding="lg"
                                    >
                                        <p className="text-sm">
                                            Supports custom headers and configurable padding.
                                        </p>
                                    </Card>
                                </div>
                            </div>

                            {/* Avatars */}
                            <div className="space-y-4">
                                <Typography variant="h3">Avatars</Typography>

                                <Card title="Avatar Sizes">
                                    <div className="flex flex-wrap items-center gap-6">
                                        <div className="text-center">
                                            <Avatar alt="Small avatar" name="John Doe" size="sm" />
                                            <p className="mt-2 text-xs">Small</p>
                                        </div>

                                        <div className="text-center">
                                            <Avatar alt="Medium avatar" name="John Doe" size="md" />
                                            <p className="mt-2 text-xs">Medium</p>
                                        </div>

                                        <div className="text-center">
                                            <Avatar alt="Large avatar" name="John Doe" size="lg" />
                                            <p className="mt-2 text-xs">Large</p>
                                        </div>

                                        <div className="text-center">
                                            <Avatar alt="Extra large avatar" name="John Doe" size="xl" />
                                            <p className="mt-2 text-xs">Extra Large</p>
                                        </div>
                                    </div>
                                </Card>

                                <Card title="Avatar Shapes and Status">
                                    <div className="flex flex-wrap items-center gap-6">
                                        <Avatar alt="Online user" name="John Doe" status="online" />
                                        <Avatar alt="Busy user" name="Jane Smith" status="busy" />
                                        <Avatar alt="Away user" name="Alex Morgan" status="away" />
                                        <Avatar alt="Offline user" name="Sam Wilson" status="offline" />
                                        <Avatar
                                            alt="Square avatar"
                                            name="Taylor Brown"
                                            shape="square"
                                            size="lg"
                                        />
                                    </div>
                                </Card>
                            </div>

                            {/* Accordion */}
                            <div className="space-y-4">
                                <Typography variant="h3">Accordion</Typography>

                                <Card title="Single Expandable Item">
                                    <Accordion
                                        items={[
                                            {
                                                id: 'general',
                                                title: 'General Information',
                                                content: 'This section contains general information about the product.',
                                            },
                                            {
                                                id: 'account',
                                                title: 'Account Settings',
                                                content: 'Manage your account preferences and personal information.',
                                            },
                                            {
                                                id: 'billing',
                                                title: 'Billing Information',
                                                content: 'View your billing details and payment information.',
                                            },
                                        ]}
                                    />
                                </Card>

                                <Card title="Multiple Expanded Items">
                                    <Accordion
                                        allowsMultipleExpanded
                                        defaultExpandedKeys={['features']}
                                        items={[
                                            {
                                                id: 'features',
                                                title: 'Features',
                                                content: 'Explore all available product features.',
                                            },
                                            {
                                                id: 'support',
                                                title: 'Support',
                                                content: 'Find documentation and customer support resources.',
                                            },
                                        ]}
                                    />
                                </Card>
                            </div>

                            {/* Dialog */}
                            <div className="space-y-4">
                                <Typography variant="h3">Dialog</Typography>

                                <Card title="Dialog Examples">
                                    <div className="flex flex-wrap gap-3">
                                        <Dialog
                                            trigger="Open Dialog"
                                            title="Confirm Action"
                                            description="Please review your action before continuing."
                                            footer={
                                                <div className="flex justify-end gap-2">
                                                    <span className="text-sm text-(--brand-text-muted)">
                                                        Use Escape or the close button to dismiss.
                                                    </span>
                                                </div>
                                            }
                                        >
                                            <p className="text-sm">
                                                This is an example of dialog content. Dialogs are useful for
                                                confirmations, forms, and important information.
                                            </p>
                                        </Dialog>

                                        <Dialog
                                            trigger="Dialog without close button"
                                            title="Information"
                                            closeButton={false}
                                        >
                                            <p className="text-sm">
                                                This dialog hides its built-in close button.
                                            </p>
                                        </Dialog>
                                    </div>
                                </Card>
                            </div>

                            {/* Drawer */}
                            <div className="space-y-4">
                                <Typography variant="h3">Drawer</Typography>

                                <Card title="Drawer Placements">
                                    <div className="flex flex-wrap gap-3">
                                        <Drawer
                                            trigger="Open Right Drawer"
                                            title="Right Drawer"
                                            description="This drawer opens from the right."
                                            placement="right"
                                            footer={
                                                <p className="text-sm text-(--brand-text-muted)">
                                                    Drawer footer content
                                                </p>
                                            }
                                        >
                                            <p className="text-sm">
                                                Drawers are useful for navigation, filters, and additional
                                                contextual content.
                                            </p>
                                        </Drawer>

                                        <Drawer
                                            trigger="Open Left Drawer"
                                            title="Left Drawer"
                                            description="This drawer opens from the left."
                                            placement="left"
                                        >
                                            <p className="text-sm">
                                                The drawer supports both left and right placements.
                                            </p>
                                        </Drawer>
                                    </div>
                                </Card>
                            </div>

                            {/* Popover */}
                            <div className="space-y-4">
                                <Typography variant="h3">Popover</Typography>

                                <Card title="Popover Placements">
                                    <div className="flex flex-wrap gap-3">
                                        <Popover trigger="Bottom Popover" placement="bottom">
                                            <div className="w-52 space-y-2">
                                                <p className="font-semibold">Bottom Popover</p>
                                                <p className="text-sm text-(--brand-text-muted)">
                                                    Additional information displayed below the trigger.
                                                </p>
                                            </div>
                                        </Popover>

                                        <Popover trigger="Top Popover" placement="top">
                                            <div className="w-52 space-y-2">
                                                <p className="font-semibold">Top Popover</p>
                                                <p className="text-sm text-(--brand-text-muted)">
                                                    Additional information displayed above the trigger.
                                                </p>
                                            </div>
                                        </Popover>

                                        <Popover trigger="Right Popover" placement="right">
                                            <div className="w-52 space-y-2">
                                                <p className="font-semibold">Right Popover</p>
                                                <p className="text-sm text-(--brand-text-muted)">
                                                    Additional contextual information.
                                                </p>
                                            </div>
                                        </Popover>

                                        <Popover
                                            trigger="Disabled Popover"
                                            isDisabled
                                        >
                                            This content should not open.
                                        </Popover>
                                    </div>
                                </Card>
                            </div>
                        </section>

                        {/* Footer */}
                        <footer className="border-t py-6 text-center">
                            <p className="text-sm text-slate-500">
                                StreetLab Design System · Built with React,
                                Next.js and Tailwind CSS
                            </p>
                        </footer>

                    </div>
                </Container>
                {toast && (
                    <div className="fixed bottom-6 right-6 z-50 w-[calc(100%-3rem)] max-w-sm">
                        <Toast
                            variant={toast.variant}
                            title={toast.title}
                            description={toast.description}
                            duration={5000}
                            onClose={closeToast}
                        />
                    </div>
                )}
            </main>
        </BrandProvider>
    );
}
