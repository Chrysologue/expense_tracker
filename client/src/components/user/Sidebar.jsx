import { useState } from 'react'
import { NavLink } from 'react-router'
import {
    Squares2X2Icon,
    CalendarDaysIcon,
    ReceiptPercentIcon,
    PlusCircleIcon,
    ClockIcon,
    Cog6ToothIcon,
    ArrowLeftStartOnRectangleIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    XMarkIcon,
    WalletIcon,
} from '@heroicons/react/24/outline'

const menuCategories = [
    {
        title: 'Overview',
        items: [
            { label: 'Dashboard', path: '/dashboard', icon: Squares2X2Icon },
            { label: 'Monthly Expenses', path: '/monthly-expenses', icon: CalendarDaysIcon },
        ],
    },
    {
        title: 'Expense Management',
        items: [
            { label: 'Expense List', path: '/expenses', icon: ReceiptPercentIcon },
            { label: 'Create Expense', path: '/expenses/create', icon: PlusCircleIcon },
            { label: 'Expense History', path: '/expenses/history', icon: ClockIcon },
        ],
    },
]

export default function Sidebar({
    isMobileOpen,
    onCloseMobile,
    user = { name: 'Alex Morgan', role: 'Admin', avatar: '' },
    onLogout,
}) {
    const [isDesktopExpanded, setIsDesktopExpanded] = useState(false)

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 rounded-lg p-2.5 text-sm font-medium transition-colors ${isActive
            ? 'bg-emerald-50 text-emerald-700'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`

    const avatarUrl =
        user.avatar ||
        `https://ui-avatars.com{encodeURIComponent(
      user.name
    )}&background=059669&color=fff`

    return (
        <>
            {/* 1. MOBILE SIDEBAR (Hidden on md and larger) */}
            <div className="md:hidden">
                {isMobileOpen && (
                    <div
                        className="fixed inset-0 z-20 bg-black/50"
                        onClick={onCloseMobile}
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-white shadow-xl transition-transform duration-300 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'
                        }`}
                >
                    {/* Brand Header */}
                    <div className="flex h-16 items-center justify-between border-b px-4">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                                <WalletIcon className="h-5 w-5" />
                            </div>
                            <span className="text-lg font-bold text-gray-900">Expenze</span>
                        </div>
                        <button
                            onClick={onCloseMobile}
                            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
                            aria-label="Close menu"
                        >
                            <XMarkIcon className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Navigation Categories */}
                    <div className="flex-1 space-y-6 overflow-y-auto p-4">
                        {menuCategories.map((category) => (
                            <div key={category.title}>
                                <p className="mb-2 px-2.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    {category.title}
                                </p>
                                <nav className="space-y-1">
                                    {category.items.map((item) => {
                                        const Icon = item.icon
                                        return (
                                            <NavLink
                                                key={item.path}
                                                to={item.path}
                                                onClick={onCloseMobile}
                                                className={linkClass}
                                            >
                                                <Icon className="h-5 w-5 shrink-0" />
                                                <span>{item.label}</span>
                                            </NavLink>
                                        )
                                    })}
                                </nav>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Account & Profile Section */}
                    <div className="border-t p-4">
                        <p className="mb-2 px-2.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Account
                        </p>
                        <nav className="space-y-1">
                            <NavLink
                                to="/settings"
                                onClick={onCloseMobile}
                                className={linkClass}
                            >
                                <Cog6ToothIcon className="h-5 w-5 shrink-0" />
                                <span>Settings</span>
                            </NavLink>
                            <button
                                onClick={() => {
                                    onCloseMobile()
                                    onLogout?.()
                                }}
                                className="flex w-full items-center gap-3 rounded-lg p-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                            >
                                <ArrowLeftStartOnRectangleIcon className="h-5 w-5 shrink-0" />
                                <span>Logout</span>
                            </button>
                        </nav>

                        {/* Profile Card */}
                        <div className="mt-4 flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                            <img
                                src={avatarUrl}
                                alt={user.name}
                                className="h-10 w-10 shrink-0 rounded-full object-cover"
                            />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-gray-900">
                                    {user.name}
                                </p>
                                <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                                    {user.role}
                                </span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            {/* 2. DESKTOP SIDEBAR (Hidden below md) */}
            <aside
                className={`hidden flex-col border-r bg-white transition-all duration-300 md:flex ${isDesktopExpanded ? 'w-64' : 'w-20'
                    }`}
            >
                {/* Brand Header & Expand Button */}
                <div className="flex h-16 items-center justify-between border-b px-4">
                    {isDesktopExpanded ? (
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                                <WalletIcon className="h-5 w-5" />
                            </div>
                            <span className="text-lg font-bold text-gray-900">Expenze</span>
                        </div>
                    ) : (
                        <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                            <WalletIcon className="h-5 w-5" />
                        </div>
                    )}

                    <button
                        onClick={() => setIsDesktopExpanded(!isDesktopExpanded)}
                        className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
                        aria-label="Toggle desktop sidebar"
                    >
                        {isDesktopExpanded ? (
                            <ChevronLeftIcon className="h-5 w-5" />
                        ) : (
                            <ChevronRightIcon className="h-5 w-5" />
                        )}
                    </button>
                </div>

                {/* Navigation Categories */}
                <div className="flex-1 space-y-6 overflow-y-auto p-3">
                    {menuCategories.map((category) => (
                        <div key={category.title}>
                            {isDesktopExpanded ? (
                                <p className="mb-2 px-2.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    {category.title}
                                </p>
                            ) : (
                                <div className="mx-auto mb-2 h-px w-6 bg-gray-200" />
                            )}

                            <nav className="space-y-1">
                                {category.items.map((item) => {
                                    const Icon = item.icon
                                    return (
                                        <NavLink
                                            key={item.path}
                                            to={item.path}
                                            title={!isDesktopExpanded ? item.label : undefined}
                                            className={({ isActive }) =>
                                                `flex items-center gap-3 rounded-lg p-2.5 text-sm font-medium transition-colors ${!isDesktopExpanded ? 'justify-center' : ''
                                                } ${isActive
                                                    ? 'bg-emerald-50 text-emerald-700'
                                                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                                }`
                                            }
                                        >
                                            <Icon className="h-5 w-5 shrink-0" />
                                            {isDesktopExpanded && (
                                                <span className="truncate">{item.label}</span>
                                            )}
                                        </NavLink>
                                    )
                                })}
                            </nav>
                        </div>
                    ))}
                </div>

                {/* Bottom Account & Profile Section */}
                <div className="border-t p-3">
                    {isDesktopExpanded ? (
                        <p className="mb-2 px-2.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Account
                        </p>
                    ) : (
                        <div className="mx-auto mb-2 h-px w-6 bg-gray-200" />
                    )}

                    <nav className="space-y-1">
                        <NavLink
                            to="/settings"
                            title={!isDesktopExpanded ? 'Settings' : undefined}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg p-2.5 text-sm font-medium transition-colors ${!isDesktopExpanded ? 'justify-center' : ''
                                } ${isActive
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                }`
                            }
                        >
                            <Cog6ToothIcon className="h-5 w-5 shrink-0" />
                            {isDesktopExpanded && <span>Settings</span>}
                        </NavLink>

                        <button
                            onClick={onLogout}
                            title={!isDesktopExpanded ? 'Logout' : undefined}
                            className={`flex w-full items-center gap-3 rounded-lg p-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 ${!isDesktopExpanded ? 'justify-center' : ''
                                }`}
                        >
                            <ArrowLeftStartOnRectangleIcon className="h-5 w-5 shrink-0" />
                            {isDesktopExpanded && <span>Logout</span>}
                        </button>
                    </nav>

                    {/* Profile Card */}
                    <div
                        className={`mt-4 flex items-center gap-3 rounded-xl bg-gray-50 p-2.5 ${!isDesktopExpanded ? 'justify-center' : ''
                            }`}
                    >
                        <img
                            src={avatarUrl}
                            alt={user.name}
                            className="h-9 w-9 shrink-0 rounded-full object-cover"
                        />
                        {isDesktopExpanded && (
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-gray-900">
                                    {user.name}
                                </p>
                                <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                                    {user.role}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </aside>
        </>
    )
}
