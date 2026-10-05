
import React, { useEffect, useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import Axios from "../../../../config/axios"
import api from "../../../../config/api"

const Permission = () => {
    const navigate = useNavigate()

    const [permissions, setPermissions] = useState([])
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")

    const handleGetPermissions = async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true)
            } else {
                setLoading(true)
            }

            setError("")

            const res = await Axios.get(api.permissions.getAll)

            if (!res?.data?.success) {
                throw new Error(
                    res?.data?.message ||
                    "Unable to get permissions"
                )
            }

            setPermissions(res?.data?.permissions || [])

        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Unable to get permissions"

            setError(message)

            toast.error(message)

        } finally {
            setLoading(false)
            setRefreshing(false)
        }
    }

    useEffect(() => {
        handleGetPermissions()
    }, [])

    const filteredPermissions = useMemo(() => {
        const query = search.trim().toLowerCase()

        if (!query) {
            return permissions
        }

        return permissions.filter(permission => {
            const nameMatch =
                permission?.name
                    ?.toLowerCase()
                    .includes(query)

            const valueMatch =
                permission?.values?.some(value =>
                    value
                        ?.toLowerCase()
                        .includes(query)
                )

            return nameMatch || valueMatch
        })
    }, [permissions, search])

    const handleClick = (permissionId) => {
        navigate("/dashboard/permissions/details", {
            state: {
                permissionId
            }
        })
    }

    const handleClearSearch = () => {
        setSearch("")
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl animate-pulse">

                    <div className="mb-8 flex items-center justify-between">

                        <div>
                            <div className="h-8 w-48 rounded bg-gray-200" />
                            <div className="mt-3 h-4 w-72 rounded bg-gray-200" />
                        </div>

                        <div className="h-11 w-36 rounded-xl bg-gray-200" />

                    </div>

                    <div className="mb-6 grid gap-4 sm:grid-cols-3">

                        <div className="h-24 rounded-2xl bg-gray-200" />
                        <div className="h-24 rounded-2xl bg-gray-200" />
                        <div className="h-24 rounded-2xl bg-gray-200" />

                    </div>

                    <div className="mb-6 h-12 rounded-xl bg-gray-200" />

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                        <div className="border-b border-gray-100 p-5">
                            <div className="h-5 w-40 rounded bg-gray-200" />
                        </div>

                        <div className="space-y-4 p-5">

                            {Array.from({ length: 5 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="h-20 rounded-xl bg-gray-100"
                                />
                            ))}

                        </div>

                    </div>

                </div>
            </div>
        )
    }

    if (error && !permissions.length) {
        return (
            <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">

                <div className="mx-auto flex min-h-[70vh] max-w-6xl items-center justify-center">

                    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">

                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
                            <svg
                                className="h-6 w-6"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 9v4"
                                />

                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 17h.01"
                                />

                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M10.3 3.6L2.8 17a2 2 0 001.75 3h14.9a2 2 0 001.75-3L13.7 3.6a2 2 0 00-3.4 0z"
                                />
                            </svg>
                        </div>

                        <h2 className="mt-4 text-lg font-semibold text-gray-900">
                            Unable to load permissions
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={() => handleGetPermissions()}
                            className="mt-6 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                        >
                            Try Again
                        </button>

                    </div>

                </div>

            </div>
        )
    }

    const totalValues = permissions.reduce(
        (total, permission) =>
            total + (permission?.values?.length || 0),
        0
    )

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-6xl">

                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                            Permissions
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Manage permission keys and their assigned values.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">

                        <button
                            type="button"
                            onClick={() => handleGetPermissions(true)}
                            disabled={refreshing}
                            className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <svg
                                className={`h-4 w-4 ${refreshing
                                        ? "animate-spin"
                                        : ""
                                    }`}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 4v5h5"
                                />

                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M20 20v-5h-5"
                                />

                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5.5 15a7 7 0 0011.9 1.9L20 15"
                                />

                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M18.5 9A7 7 0 006.6 7.1L4 9"
                                />
                            </svg>

                            {refreshing
                                ? "Refreshing..."
                                : "Refresh"
                            }
                        </button>

                        <Link
                            to="/dashboard/permissions/create"
                            className="flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                        >
                            <svg
                                className="h-4 w-4"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                                    clipRule="evenodd"
                                />
                            </svg>

                            Create Permission
                        </Link>

                    </div>

                </div>

                <div className="mb-6 grid gap-4 sm:grid-cols-3">

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                    Total Permissions
                                </p>

                                <p className="mt-2 text-2xl font-semibold text-gray-900">
                                    {permissions.length}
                                </p>
                            </div>

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                                <svg
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M8 6h13M8 12h13M8 18h13"
                                    />

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3 6h.01M3 12h.01M3 18h.01"
                                    />
                                </svg>
                            </div>

                        </div>

                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                    Total Values
                                </p>

                                <p className="mt-2 text-2xl font-semibold text-gray-900">
                                    {totalValues}
                                </p>
                            </div>

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <svg
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 7h16M4 12h16M4 17h10"
                                    />
                                </svg>
                            </div>

                        </div>

                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                    Search Results
                                </p>

                                <p className="mt-2 text-2xl font-semibold text-gray-900">
                                    {filteredPermissions.length}
                                </p>
                            </div>

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                <svg
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                >
                                    <circle
                                        cx="11"
                                        cy="11"
                                        r="7"
                                    />

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M20 20l-4-4"
                                    />
                                </svg>
                            </div>

                        </div>

                    </div>

                </div>

                <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">

                    <div className="relative">

                        <svg
                            className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <circle
                                cx="11"
                                cy="11"
                                r="7"
                            />

                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M20 20l-4-4"
                            />
                        </svg>

                        <input
                            type="text"
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            placeholder="Search permissions or values..."
                            className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-11 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={handleClearSearch}
                                className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                            >
                                ×
                            </button>
                        )}

                    </div>

                </div>

                {filteredPermissions.length === 0 ? (

                    <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">

                            <svg
                                className="h-7 w-7"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 12h6M9 16h6M8 4h8l3 3v13H5V4h3z"
                                />

                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M16 4v4h4"
                                />
                            </svg>

                        </div>

                        <h2 className="mt-4 text-base font-semibold text-gray-900">
                            {search
                                ? "No matching permissions"
                                : "No permissions created"
                            }
                        </h2>

                        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                            {search
                                ? "Try a different permission name or value."
                                : "Create your first permission key to start managing access control."
                            }
                        </p>

                        {search ? (
                            <button
                                type="button"
                                onClick={handleClearSearch}
                                className="mt-5 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                            >
                                Clear Search
                            </button>
                        ) : (
                            <Link
                                to="/dashboard/permissions/create"
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                            >
                                <svg
                                    className="h-4 w-4"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                                        clipRule="evenodd"
                                    />
                                </svg>

                                Create Permission
                            </Link>
                        )}

                    </div>

                ) : (

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 px-6 py-5 sm:flex-row sm:items-center">

                            <div>
                                <h2 className="text-base font-semibold text-gray-900">
                                    Permission Keys
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    {filteredPermissions.length} permission
                                    {filteredPermissions.length !== 1
                                        ? "s"
                                        : ""
                                    }{" "}
                                    found
                                </p>
                            </div>

                        </div>

                        <div className="divide-y divide-gray-100">

                            {filteredPermissions.map(permission => (

                                <div
                                    key={permission._id}
                                    className="group px-6 py-5 transition hover:bg-gray-50"
                                >

                                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                                        <div className="flex min-w-0 items-start gap-4">

                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition group-hover:bg-violet-100 group-hover:text-violet-600">
                                                <svg
                                                    className="h-5 w-5"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M15.5 7.5a4 4 0 10-7.8 1.2L4 12.4V16h3v3h3v-3h2l3.2-3.2a4 4 0 001.3-5.3z"
                                                    />

                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M13.5 8.5h.01"
                                                    />
                                                </svg>
                                            </div>

                                            <div className="min-w-0">

                                                <div className="flex flex-wrap items-center gap-2">

                                                    <h3 className="text-base font-semibold text-gray-900">
                                                        {permission.name}
                                                    </h3>

                                                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                                                        {permission.values?.length || 0}{" "}
                                                        value
                                                        {permission.values?.length !== 1
                                                            ? "s"
                                                            : ""
                                                        }
                                                    </span>

                                                </div>

                                                <p className="mt-1 break-all font-mono text-xs text-gray-400">
                                                    {permission._id}
                                                </p>

                                                <div className="mt-3 flex flex-wrap gap-2">

                                                    {permission.values?.length ? (
                                                        permission.values.map(
                                                            value => (
                                                                <span
                                                                    key={value}
                                                                    className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-600"
                                                                >
                                                                    {value}
                                                                </span>
                                                            )
                                                        )
                                                    ) : (
                                                        <span className="text-xs text-gray-400">
                                                            No values assigned
                                                        </span>
                                                    )}

                                                </div>

                                            </div>

                                        </div>

                                        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-gray-100 pt-4 lg:border-0 lg:pt-0">

                                            <div className="hidden text-right sm:block">
                                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                    Created By
                                                </p>

                                                <p className="mt-1 text-sm text-gray-600">
                                                    {typeof permission.createdBy === "object"
                                                        ? permission.createdBy?.name || "Unknown"
                                                        : "Administrator"
                                                    }
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleClick(
                                                        permission._id
                                                    )
                                                }
                                                className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-gray-400 hover:bg-gray-100"
                                            >
                                                Manage

                                                <svg
                                                    className="h-4 w-4"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                )}

            </div>

        </div>
    )
}

export default Permission