
import React, { useState } from "react"
import { toast } from "sonner"
import Axios from "../../../../config/axios"
import api from "../../../../config/api"
import { useNavigate } from "react-router-dom"

const CreatePermission = () => {
    const [name, setName] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleCreatePermissionKey = async (e) => {
        e.preventDefault()

        const permissionName = name.trim()

        if (!permissionName) {
            toast.error("Permission name is required")
            return
        }

        if (permissionName.length < 2) {
            toast.error("Permission name must be at least 2 characters")
            return
        }

        try {
            setLoading(true)


            const res = await Axios.post(
                api.permissions.createKey,
                {
                    name: permissionName
                }
            )

            if (res?.data?.success) {
                toast.success(
                    res?.data?.message || "Permission created successfully"
                )

                const permissionId = res?.data?.permission?._id

                if (permissionId) {
                    navigate("/dashboard/permissions/details", {
                        state: {
                            permissionId
                        }
                    })
                } else {
                    navigate("/dashboard/permissions")
                }
            } else {
                toast.error(
                    res?.data?.message || "Unable to create permission"
                )
            }

        } catch (error) {
            console.log(error?.response)
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Unable to create permission key"
            )
        } finally {
            setLoading(false)
        }
    }

    const handleCancel = () => {
        if (loading) return

        navigate("/dashboard/permissions")
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-3xl">

                <div className="mb-8">
                    <button
                        type="button"
                        onClick={handleCancel}
                        disabled={loading}
                        className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <svg
                            className="h-4 w-4"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M17 10a1 1 0 01-1 1H6.414l3.293 3.293a1 1 0 01-1.414 1.414l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L6.414 9H16a1 1 0 011 1z"
                                clipRule="evenodd"
                            />
                        </svg>

                        Back to Permissions
                    </button>

                    <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                        Create Permission
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
                        Create a permission key first. You can add permission
                        values such as read, write, update, or delete after
                        creating it.
                    </p>
                </div>

                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
                        <div className="flex items-center gap-4">

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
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

                            <div>
                                <h2 className="text-base font-semibold text-gray-900">
                                    Permission key
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Define the resource or feature this
                                    permission controls.
                                </p>
                            </div>

                        </div>
                    </div>

                    <form onSubmit={handleCreatePermissionKey}>

                        <div className="px-6 py-7 sm:px-8">

                            <label
                                htmlFor="permission-name"
                                className="mb-2 block text-sm font-medium text-gray-800"
                            >
                                Permission name
                            </label>

                            <input
                                id="permission-name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. users, products, orders"
                                disabled={loading}
                                autoFocus
                                maxLength={100}
                                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 disabled:cursor-not-allowed disabled:bg-gray-50"
                            />

                            <div className="mt-2 flex items-center justify-between">
                                <p className="text-xs text-gray-500">
                                    Use a clear name that represents a
                                    resource or feature.
                                </p>

                                <span className="text-xs text-gray-400">
                                    {name.length}/100
                                </span>
                            </div>

                            <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 px-4 py-4">
                                <div className="flex gap-3">

                                    <svg
                                        className="mt-0.5 h-4 w-4 shrink-0 text-gray-500"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M18 10A8 8 0 112 10a8 8 0 0116 0zm-7-3a1 1 0 11-2 0v-.01a1 1 0 012 0V7zm-2 2a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                            clipRule="evenodd"
                                        />
                                    </svg>

                                    <div>
                                        <p className="text-sm font-medium text-gray-700">
                                            What happens next?
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-gray-500">
                                            After creating the permission key,
                                            you'll be redirected to its details
                                            page where you can manage its
                                            permission values.
                                        </p>
                                    </div>

                                </div>
                            </div>

                        </div>

                        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 bg-gray-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">

                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={loading}
                                className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading || !name.trim()}
                                className="flex min-w-[150px] items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        Creating...
                                    </>
                                ) : (
                                    <>
                                        Create Permission

                                        <svg
                                            className="h-4 w-4"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </>
                                )}
                            </button>

                        </div>

                    </form>
                </div>

            </div>

        </div>
    )
}

export default CreatePermission
