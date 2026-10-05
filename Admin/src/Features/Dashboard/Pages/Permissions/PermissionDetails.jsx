
import React, { useEffect, useMemo, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import Axios from "../../../../config/axios"
import api from "../../../../config/api"

const PermissionDetails = () => {
    const location = useLocation()
    const navigate = useNavigate()

    const permissionId = location?.state?.permissionId

    const [permission, setPermission] = useState(null)

    const [inputValue, setInputValue] = useState("")

    const [valuesToAdd, setValuesToAdd] = useState([])
    const [valuesToRemove, setValuesToRemove] = useState([])

    const [fetchLoading, setFetchLoading] = useState(true)
    const [assignLoading, setAssignLoading] = useState(false)
    const [removeLoading, setRemoveLoading] = useState(false)

    const permissionValues = useMemo(() => {
        return permission?.values || []
    }, [permission])

    const handleGetDetails = async () => {
        try {
            setFetchLoading(true)

            const res = await Axios.get(
                api.permissions.details + `?permissionId=${permissionId}`
            )

            if (!res?.data?.success) {
                throw new Error(
                    res?.data?.message || "Unable to get permission details"
                )
            }

            setPermission(res?.data?.permission || null)

        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Unable to get permission details"
            )

            navigate(-1)
        } finally {
            setFetchLoading(false)
        }
    }

    const handleInputKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault()
            handleAddInputValue()
        }
    }

    const handleAddInputValue = () => {
        const value = inputValue.trim().toLowerCase()

        if (!value) {
            toast.error("Enter a permission value")
            return
        }

        const alreadyExists = permissionValues.some(
            item => item.trim().toLowerCase() === value
        )

        if (alreadyExists) {
            toast.error(`"${value}" already exists`)
            return
        }

        const alreadyPending = valuesToAdd.some(
            item => item.toLowerCase() === value
        )

        if (alreadyPending) {
            toast.error(`"${value}" is already added`)
            return
        }

        setValuesToAdd(prev => [
            ...prev,
            value
        ])

        setInputValue("")
    }

    const handleRemovePendingAddValue = (value) => {
        setValuesToAdd(prev =>
            prev.filter(item => item !== value)
        )
    }

    const handleClearPendingValues = () => {
        setValuesToAdd([])
    }

    const handleSelectValueForRemoval = (value) => {
        setValuesToRemove(prev => {
            if (prev.includes(value)) {
                return prev.filter(item => item !== value)
            }

            return [
                ...prev,
                value
            ]
        })
    }

    const handleClearRemoveSelection = () => {
        setValuesToRemove([])
    }

    const handleAssignValues = async () => {
        if (!valuesToAdd.length) {
            toast.error("Add at least one value")
            return
        }

        const uniqueValues = [
            ...new Set(
                valuesToAdd.map(value =>
                    value.trim().toLowerCase()
                )
            )
        ]

        const existingValues = new Set(
            permissionValues.map(value =>
                value.trim().toLowerCase()
            )
        )

        const finalValues = uniqueValues.filter(
            value => !existingValues.has(value)
        )

        if (!finalValues.length) {
            toast.error("All selected values already exist")
            return
        }

        try {
            setAssignLoading(true)

            const res = await Axios.post(
                api.permissions.assingValuse,
                {
                    permissionId,
                    values: finalValues
                }
            )

            if (!res?.data?.success) {
                throw new Error(
                    res?.data?.message ||
                    "Unable to assign values"
                )
            }

            const updatedPermission = res?.data?.permission

            if (updatedPermission) {
                setPermission(updatedPermission)
            }

            setValuesToAdd([])

            if (res?.data?.notUnique?.length) {
                toast.warning(
                    `${res.data.notUnique.length} value(s) already existed`
                )
            }

            if (res?.data?.totalInserted > 0) {
                toast.success(
                    `${res.data.totalInserted} permission value(s) added`
                )
            } else {
                toast.info(
                    res?.data?.message ||
                    "No new values were added"
                )
            }

        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Unable to assign values"
            )
        } finally {
            setAssignLoading(false)
        }
    }

    const handleRemoveValues = async (values) => {
        if (!values?.length) {
            toast.error("Select at least one value")
            return
        }

        const uniqueValues = [
            ...new Set(
                values.map(value =>
                    value.trim().toLowerCase()
                )
            )
        ]

        if (!uniqueValues.length) {
            toast.error("No valid values selected")
            return
        }

        try {
            setRemoveLoading(true)

            const res = await Axios.post(
                api.permissions.removeValues,
                {
                    permissionId,
                    values: uniqueValues
                }
            )

            if (!res?.data?.success) {
                throw new Error(
                    res?.data?.message ||
                    "Unable to remove values"
                )
            }

            const updatedPermission = res?.data?.permission

            if (updatedPermission) {
                setPermission(updatedPermission)
            }

            setValuesToRemove([])

            if (res?.data?.notFound?.length) {
                toast.warning(
                    `${res.data.notFound.length} value(s) were not found`
                )
            }

            if (res?.data?.totalRemoved > 0) {
                toast.success(
                    `${res.data.totalRemoved} permission value(s) removed`
                )
            } else {
                toast.info(
                    res?.data?.message ||
                    "No values were removed"
                )
            }

        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Unable to remove values"
            )
        } finally {
            setRemoveLoading(false)
        }
    }

    const handleRemoveSingleValue = async (value) => {
        await handleRemoveValues([value])
    }

    useEffect(() => {
        if (!permissionId) {
            navigate(-1)
            return
        }

        handleGetDetails()
    }, [permissionId])

    if (fetchLoading) {
        return (
            <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-5xl animate-pulse">

                    <div className="mb-6 h-5 w-32 rounded bg-gray-200" />

                    <div className="mb-8 flex items-center justify-between">
                        <div className="flex items-center gap-4">

                            <div className="h-12 w-12 rounded-xl bg-gray-200" />

                            <div>
                                <div className="h-7 w-48 rounded bg-gray-200" />
                                <div className="mt-2 h-4 w-72 rounded bg-gray-200" />
                            </div>

                        </div>

                        <div className="h-16 w-28 rounded-xl bg-gray-200" />
                    </div>

                    <div className="grid gap-6 lg:grid-cols-3">

                        <div className="rounded-2xl border border-gray-200 bg-white lg:col-span-2">

                            <div className="border-b border-gray-100 p-6">
                                <div className="h-5 w-40 rounded bg-gray-200" />
                                <div className="mt-2 h-4 w-72 rounded bg-gray-200" />
                            </div>

                            <div className="p-6">

                                <div className="h-12 w-full rounded-xl bg-gray-200" />

                                <div className="mt-8 h-5 w-32 rounded bg-gray-200" />

                                <div className="mt-4 space-y-2">
                                    <div className="h-14 rounded-xl bg-gray-200" />
                                    <div className="h-14 rounded-xl bg-gray-200" />
                                    <div className="h-14 rounded-xl bg-gray-200" />
                                </div>

                            </div>

                        </div>

                        <div className="space-y-6">
                            <div className="h-64 rounded-2xl bg-gray-200" />
                            <div className="h-40 rounded-2xl bg-gray-200" />
                        </div>

                    </div>

                </div>
            </div>
        )
    }

    if (!permission) {
        return null
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-5xl">

                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    disabled={assignLoading || removeLoading}
                    className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <svg
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M17 10a1 1 0 01-1 1H6.414l3.293 3.293a1 1 0 01-1.414 1.414l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L6.414 9H16a1 1 0 011 1z"
                            clipRule="evenodd"
                        />
                    </svg>

                    Back to Permissions
                </button>

                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                    <div className="flex items-center gap-4">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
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
                                    d="M15.5 7.5a4 4 0 10-7.8 1.2L4 12.4V16h3v3h3v-3h2l3.2-3.2a4 4 0 001.3-5.3z"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M13.5 8.5h.01"
                                />
                            </svg>
                        </div>

                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                                {permission.name}
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                Manage values assigned to this permission
                            </p>
                        </div>

                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white px-5 py-3">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Total Values
                        </p>

                        <p className="mt-1 text-xl font-semibold text-gray-900">
                            {permissionValues.length}
                        </p>
                    </div>

                </div>

                <div className="grid gap-6 lg:grid-cols-3">

                    <div className="lg:col-span-2">

                        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                            <div className="border-b border-gray-100 px-6 py-5">
                                <h2 className="text-base font-semibold text-gray-900">
                                    Permission Values
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Add new values or remove existing values
                                    from this permission.
                                </p>
                            </div>

                            <div className="p-6">

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-800">
                                        Add permission value
                                    </label>

                                    <div className="flex flex-col gap-3 sm:flex-row">

                                        <input
                                            type="text"
                                            value={inputValue}
                                            onChange={(e) =>
                                                setInputValue(e.target.value)
                                            }
                                            onKeyDown={handleInputKeyDown}
                                            disabled={assignLoading || removeLoading}
                                            placeholder="e.g. read, write, delete"
                                            className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 disabled:cursor-not-allowed disabled:bg-gray-50"
                                        />

                                        <button
                                            type="button"
                                            onClick={handleAddInputValue}
                                            disabled={
                                                assignLoading ||
                                                removeLoading ||
                                                !inputValue.trim()
                                            }
                                            className="rounded-xl bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            Add
                                        </button>

                                    </div>

                                    <p className="mt-2 text-xs text-gray-400">
                                        Press Enter to add a value. Values are
                                        normalized to lowercase.
                                    </p>
                                </div>

                                {valuesToAdd.length > 0 && (
                                    <div className="mt-6 rounded-xl border border-violet-100 bg-violet-50 p-4">

                                        <div className="flex items-center justify-between">

                                            <div>
                                                <p className="text-sm font-semibold text-gray-900">
                                                    Values ready to add
                                                </p>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    These values have not been
                                                    saved yet.
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={handleClearPendingValues}
                                                disabled={assignLoading}
                                                className="text-xs font-medium text-gray-500 hover:text-gray-900"
                                            >
                                                Clear
                                            </button>

                                        </div>

                                        <div className="mt-4 flex flex-wrap gap-2">

                                            {valuesToAdd.map(value => (
                                                <div
                                                    key={value}
                                                    className="flex items-center gap-2 rounded-lg border border-violet-200 bg-white px-3 py-2"
                                                >

                                                    <span className="text-sm font-medium text-gray-800">
                                                        {value}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleRemovePendingAddValue(
                                                                value
                                                            )
                                                        }
                                                        disabled={assignLoading}
                                                        className="text-lg leading-none text-gray-400 hover:text-red-500"
                                                    >
                                                        ×
                                                    </button>

                                                </div>
                                            ))}

                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleAssignValues}
                                            disabled={assignLoading}
                                            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {assignLoading && (
                                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                            )}

                                            {assignLoading
                                                ? "Adding..."
                                                : `Add ${valuesToAdd.length} Value${valuesToAdd.length > 1 ? "s" : ""}`
                                            }
                                        </button>

                                    </div>
                                )}

                                <div className="mt-8">

                                    <div className="mb-4 flex items-center justify-between">

                                        <div>
                                            <h3 className="text-sm font-semibold text-gray-900">
                                                Assigned Values
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500">
                                                Select values to remove multiple
                                                at once.
                                            </p>
                                        </div>

                                        {permissionValues.length > 0 && (
                                            <span className="text-xs text-gray-400">
                                                {permissionValues.length} assigned
                                            </span>
                                        )}

                                    </div>

                                    {permissionValues.length === 0 ? (
                                        <div className="rounded-xl border border-dashed border-gray-300 px-6 py-12 text-center">

                                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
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
                                                        d="M12 6v12M6 12h12"
                                                    />
                                                </svg>
                                            </div>

                                            <p className="mt-3 text-sm font-medium text-gray-700">
                                                No values assigned
                                            </p>

                                            <p className="mt-1 text-xs text-gray-500">
                                                Add your first permission value
                                                above.
                                            </p>

                                        </div>
                                    ) : (
                                        <div className="space-y-2">

                                            {permissionValues.map(value => {

                                                const isSelected =
                                                    valuesToRemove.includes(
                                                        value
                                                    )

                                                return (
                                                    <div
                                                        key={value}
                                                        className={`flex items-center justify-between rounded-xl border px-4 py-3 transition ${
                                                            isSelected
                                                                ? "border-red-200 bg-red-50"
                                                                : "border-gray-200 bg-white"
                                                        }`}
                                                    >

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleSelectValueForRemoval(
                                                                    value
                                                                )
                                                            }
                                                            disabled={removeLoading}
                                                            className="flex min-w-0 items-center gap-3 text-left"
                                                        >

                                                            <span
                                                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                                                    isSelected
                                                                        ? "border-red-500 bg-red-500 text-white"
                                                                        : "border-gray-300 bg-white"
                                                                }`}
                                                            >
                                                                {isSelected && (
                                                                    <svg
                                                                        className="h-3.5 w-3.5"
                                                                        viewBox="0 0 20 20"
                                                                        fill="currentColor"
                                                                    >
                                                                        <path
                                                                            fillRule="evenodd"
                                                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 11.586l7.293-7.293a1 1 0 011.414 0z"
                                                                            clipRule="evenodd"
                                                                        />
                                                                    </svg>
                                                                )}
                                                            </span>

                                                            <span className="truncate text-sm font-medium text-gray-800">
                                                                {value}
                                                            </span>

                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleRemoveSingleValue(
                                                                    value
                                                                )
                                                            }
                                                            disabled={
                                                                removeLoading ||
                                                                assignLoading
                                                            }
                                                            className="ml-4 shrink-0 rounded-lg px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                                                        >
                                                            {removeLoading
                                                                ? "Removing..."
                                                                : "Remove"
                                                            }
                                                        </button>

                                                    </div>
                                                )
                                            })}

                                        </div>
                                    )}

                                    {valuesToRemove.length > 0 && (
                                        <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4">

                                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                                                <div>
                                                    <p className="text-sm font-semibold text-red-800">
                                                        {valuesToRemove.length}{" "}
                                                        value
                                                        {valuesToRemove.length > 1
                                                            ? "s"
                                                            : ""
                                                        }{" "}
                                                        selected
                                                    </p>

                                                    <p className="mt-1 text-xs text-red-600">
                                                        Selected values will be
                                                        removed permanently.
                                                    </p>
                                                </div>

                                                <div className="flex gap-2">

                                                    <button
                                                        type="button"
                                                        onClick={
                                                            handleClearRemoveSelection
                                                        }
                                                        disabled={removeLoading}
                                                        className="rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-50"
                                                    >
                                                        Clear
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleRemoveValues(
                                                                valuesToRemove
                                                            )
                                                        }
                                                        disabled={removeLoading}
                                                        className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                                    >
                                                        {removeLoading && (
                                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                                        )}

                                                        {removeLoading
                                                            ? "Removing..."
                                                            : "Remove Selected"
                                                        }
                                                    </button>

                                                </div>

                                            </div>

                                        </div>
                                    )}

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="space-y-6">

                        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                            <div className="border-b border-gray-100 px-5 py-4">
                                <h3 className="text-sm font-semibold text-gray-900">
                                    Permission Information
                                </h3>
                            </div>

                            <div className="space-y-5 p-5">

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                        Name
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-gray-900">
                                        {permission.name}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                        Permission ID
                                    </p>

                                    <p className="mt-1 break-all font-mono text-xs text-gray-500">
                                        {permission._id}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                        Created By
                                    </p>

                                    <div className="mt-2">

                                        <p className="text-sm font-medium text-gray-900">
                                            {permission.createdBy?.name || "Unknown"}
                                        </p>

                                        {permission.createdBy?.email && (
                                            <p className="mt-1 break-all text-xs text-gray-500">
                                                {permission.createdBy.email}
                                            </p>
                                        )}

                                        {permission.createdBy?.phone && (
                                            <p className="mt-1 text-xs text-gray-500">
                                                {permission.createdBy.phone}
                                            </p>
                                        )}

                                    </div>
                                </div>

                            </div>

                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                            <div className="flex items-start gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                                    <svg
                                        className="h-4 w-4"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M18 10A8 8 0 112 10a8 8 0 0116 0zm-7-3a1 1 0 11-2 0v-.01a1 1 0 012 0V7zm-2 2a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-gray-800">
                                        Permission values
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-gray-500">
                                        Values represent the actions available
                                        for this permission, such as read,
                                        create, update, and delete.
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default PermissionDetails
 