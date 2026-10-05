
import React, {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import {
    createPortal,
} from "react-dom";

import {
    Users,
    Search,
    RefreshCw,
    ChevronDown,
    Mail,
    Phone,
    ShieldCheck,
    UserRound,
    UsersRound,
    MoreVertical,
    Eye,
    Pencil,
    UserX,
    UserCheck,
    Loader2,
    AlertCircle,
    Inbox,
    Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom"
import Axios from "../../../../config/axios";
import api from "../../../../config/api";


const Admins = () => {

    /* =====================================================
       DATA
    ====================================================== */

    const [admins, setAdmins] = useState([]);

    const [page, setPage] = useState(1);

    const [limit] = useState(20);

    const [totalPage, setTotalPage] = useState(0);

    const navigate = useNavigate()


    /* =====================================================
       LOADING / ERROR
    ====================================================== */

    const [loading, setLoading] = useState(true);

    const [loadingMore, setLoadingMore] = useState(false);

    const [error, setError] = useState("");


    /* =====================================================
       SEARCH
    ====================================================== */

    const [search, setSearch] = useState("");


    /* =====================================================
       ACTION MENU
    ====================================================== */

    const [openMenu, setOpenMenu] = useState(null);

    /*
     * Position of the portal menu.
     *
     * top:
     * left:
     * placement:
     */
    const [menuPosition, setMenuPosition] = useState(null);


    /*
     * Prevent multiple load-more requests.
     */
    const isLoadingMore = useRef(false);


    /*
     * Used for throttling Load More.
     */
    const lastLoadMoreTime = useRef(0);


    /* =====================================================
       GET ADMINS
    ====================================================== */

    const handleGetAdmins = useCallback(
        async (pageNumber = 1, append = false) => {

            try {

                if (append) {
                    setLoadingMore(true);
                } else {
                    setLoading(true);
                }

                setError("");

                const res = await Axios.get(
                    `${api.admin.getAll}?page=${pageNumber}&limit=${limit}`
                );

                const data = res?.data;


                if (!data?.success) {
                    throw new Error(
                        data?.message ||
                        "Failed to fetch admins"
                    );
                }


                const newAdmins = data?.admins || [];


                /*
                 * First request
                 */
                if (!append) {

                    setAdmins(newAdmins);

                }

                /*
                 * Load next page
                 */
                else {

                    setAdmins((prev) => [
                        ...prev,
                        ...newAdmins,
                    ]);

                }


                setPage(
                    data?.pagination?.currentPage ||
                    pageNumber
                );


                setTotalPage(
                    data?.pagination?.totalPages ||
                    0
                );


            } catch (error) {

                console.error(error);

                setError(
                    error?.response?.data?.message ||
                    error?.message ||
                    "Something went wrong while fetching admins."
                );

            } finally {

                setLoading(false);

                setLoadingMore(false);

                isLoadingMore.current = false;

            }

        },
        [limit]
    );


    /* =====================================================
       INITIAL LOAD
    ====================================================== */

    useEffect(() => {

        handleGetAdmins(1, false);

    }, [handleGetAdmins]);


    /* =====================================================
       CLOSE MENU ON OUTSIDE CLICK
    ====================================================== */

    useEffect(() => {

        const handleOutsideClick = (event) => {

            /*
             * If menu is not open,
             * nothing to do.
             */
            if (!openMenu) {
                return;
            }


            /*
             * Don't close if click happened
             * inside the action button.
             */
            if (
                event.target.closest(
                    "[data-admin-action-button]"
                )
            ) {
                return;
            }


            /*
             * Don't close if click happened
             * inside the portal menu.
             */
            if (
                event.target.closest(
                    "[data-admin-action-menu]"
                )
            ) {
                return;
            }


            setOpenMenu(null);

            setMenuPosition(null);

        };


        document.addEventListener(
            "mousedown",
            handleOutsideClick
        );


        return () => {

            document.removeEventListener(
                "mousedown",
                handleOutsideClick
            );

        };

    }, [openMenu]);


    /* =====================================================
       ESCAPE KEY
    ====================================================== */

    useEffect(() => {

        const handleEscape = (event) => {

            if (event.key === "Escape") {

                setOpenMenu(null);

                setMenuPosition(null);

            }

        };


        document.addEventListener(
            "keydown",
            handleEscape
        );


        return () => {

            document.removeEventListener(
                "keydown",
                handleEscape
            );

        };

    }, []);


    /* =====================================================
       CLOSE MENU ON SCROLL
    ====================================================== */

    useEffect(() => {

        if (!openMenu) {
            return;
        }


        const handleScroll = () => {

            setOpenMenu(null);

            setMenuPosition(null);

        };


        /*
         * Capture = true so it also catches
         * scrolling inside the table.
         */
        window.addEventListener(
            "scroll",
            handleScroll,
            true
        );


        return () => {

            window.removeEventListener(
                "scroll",
                handleScroll,
                true
            );

        };

    }, [openMenu]);


    /* =====================================================
       ACTION MENU POSITION
    ====================================================== */

    const handleOpenMenu = (event, adminId) => {

        /*
         * Toggle current menu.
         */
        if (openMenu === adminId) {

            setOpenMenu(null);

            setMenuPosition(null);

            return;

        }


        const button =
            event.currentTarget;


        const rect =
            button.getBoundingClientRect();


        /*
         * Approximate menu dimensions.
         *
         * The actual menu is 176px wide.
         * Height is approximately 145px.
         */
        const menuWidth = 176;

        const menuHeight = 145;

        const gap = 8;


        /*
         * Viewport dimensions.
         */
        const viewportWidth =
            window.innerWidth;

        const viewportHeight =
            window.innerHeight;


        /*
         * Space available below button.
         */
        const spaceBelow =
            viewportHeight - rect.bottom;


        /*
         * Decide whether menu should
         * open upward.
         */
        const shouldOpenUp =
            spaceBelow < menuHeight + gap;


        /*
         * Horizontal position.
         *
         * Align right edge of menu
         * with right edge of button.
         */
        let left =
            rect.right - menuWidth;


        /*
         * Prevent menu from going
         * outside left side.
         */
        if (left < 8) {
            left = 8;
        }


        /*
         * Prevent menu from going
         * outside right side.
         */
        if (
            left + menuWidth >
            viewportWidth - 8
        ) {

            left =
                viewportWidth -
                menuWidth -
                8;

        }


        /*
         * Vertical position.
         */
        let top;


        if (shouldOpenUp) {

            top =
                rect.top -
                menuHeight -
                gap;

        } else {

            top =
                rect.bottom +
                gap;

        }


        /*
         * Safety check.
         */
        if (top < 8) {
            top = 8;
        }


        if (
            top + menuHeight >
            viewportHeight - 8
        ) {

            top =
                viewportHeight -
                menuHeight -
                8;

        }


        setMenuPosition({
            top,
            left,
        });


        setOpenMenu(adminId);

    };


    /* =====================================================
       THROTTLED LOAD MORE
    ====================================================== */

    const handleLoadMore = () => {

        const now = Date.now();


        /*
         * 800ms throttle.
         */
        if (
            now -
            lastLoadMoreTime.current <
            800
        ) {

            return;

        }


        lastLoadMoreTime.current = now;


        /*
         * Already loading.
         */
        if (isLoadingMore.current) {
            return;
        }


        /*
         * No more pages.
         */
        if (page >= totalPage) {
            return;
        }


        isLoadingMore.current = true;


        handleGetAdmins(
            page + 1,
            true
        );

    };


    /* =====================================================
       REFRESH
    ====================================================== */

    const handleRefresh = () => {

        /*
         * Close menu first.
         */
        setOpenMenu(null);

        setMenuPosition(null);


        setPage(1);

        setAdmins([]);

        handleGetAdmins(1, false);

    };


    /* =====================================================
       SEARCH
    ====================================================== */

    const filteredAdmins =
        admins.filter((admin) => {

            const query =
                search
                    .toLowerCase()
                    .trim();


            if (!query) {
                return true;
            }


            return (
                admin?.name
                    ?.toLowerCase()
                    .includes(query) ||

                admin?.email
                    ?.toLowerCase()
                    .includes(query) ||

                admin?.phone
                    ?.toLowerCase()
                    .includes(query) ||

                admin?.role
                    ?.toLowerCase()
                    .includes(query) ||

                admin?.status
                    ?.toLowerCase()
                    .includes(query)
            );

        });


    /* =====================================================
       ROLE BADGE
    ====================================================== */

    const getRoleBadge = (role) => {

        const roleStyles = {

            admin:
                "bg-purple-50 text-purple-700 border-purple-200",

            manager:
                "bg-blue-50 text-blue-700 border-blue-200",

            employee:
                "bg-gray-100 text-gray-700 border-gray-200",

        };


        return (

            <span
                className={`
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    border
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    capitalize

                    ${roleStyles[role] ||
                    "bg-gray-100 text-gray-700 border-gray-200"
                    }
                `}
            >

                <ShieldCheck size={13} />

                {role || "Unknown"}

            </span>

        );

    };


    /* =====================================================
       STATUS BADGE
    ====================================================== */

    const getStatusBadge = (status) => {

        const isActive =
            status === "active";


        return (

            <span
                className={`
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    border
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    capitalize

                    ${isActive
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-red-200 bg-red-50 text-red-700"
                    }
                `}
            >

                <span
                    className={`
                        h-1.5
                        w-1.5
                        rounded-full

                        ${isActive
                            ? "bg-green-500"
                            : "bg-red-500"
                        }
                    `}
                />

                {status || "Unknown"}

            </span>

        );

    };


    /* =====================================================
       ACTION MENU
    ====================================================== */

    const renderActionMenu = () => {

        if (
            !openMenu ||
            !menuPosition
        ) {
            return null;
        }


        const admin =
            admins.find(
                (item) =>
                    item._id === openMenu
            );


        if (!admin) {
            return null;
        }


        return createPortal(

            <div
                data-admin-action-menu
                style={{
                    position: "fixed",
                    top: menuPosition.top,
                    left: menuPosition.left,
                }}
                className="
                    card
                    z-[99999]
                    w-44
                    overflow-hidden
                    rounded-xl
                    border
                    border-gray-100
                    bg-white
                    py-1
                    shadow-xl
                "
            >

                {/* VIEW */}

                <button
                    onClick={() => {

                        navigate("/dashboard/admin-details", {
                            state: {
                                adminId: admin?._id
                            }
                        })
                        setOpenMenu(null);

                        setMenuPosition(null);

                    }}
                    className="
                        text-primary
                        flex
                        w-full
                        items-center
                        gap-3
                        px-4
                        py-2.5
                        text-sm
                        transition
                        hover:bg-gray-50
                    "
                >

                    <Eye size={16} />

                    <span>
                        View
                    </span>

                </button>


                {/* EDIT */}

                <button
                    onClick={() => {

                        console.log(
                            "Edit admin",
                            admin
                        );

                        setOpenMenu(null);

                        setMenuPosition(null);

                    }}
                    className="
                        text-primary
                        flex
                        w-full
                        items-center
                        gap-3
                        px-4
                        py-2.5
                        text-sm
                        transition
                        hover:bg-gray-50
                    "
                >

                    <Pencil size={16} />

                    <span>
                        Edit
                    </span>

                </button>


                {/* STATUS */}

                <button
                    onClick={() => {

                        console.log(
                            "Change status",
                            admin
                        );

                        setOpenMenu(null);

                        setMenuPosition(null);

                    }}
                    className="
                        flex
                        w-full
                        items-center
                        gap-3
                        px-4
                        py-2.5
                        text-sm
                        text-red-600
                        transition
                        hover:bg-red-50
                    "
                >

                    {admin.status === "active" ? (

                        <>

                            <UserX size={16} />

                            <span>
                                Deactivate
                            </span>

                        </>

                    ) : (

                        <>

                            <UserCheck size={16} />

                            <span>
                                Activate
                            </span>

                        </>

                    )}

                </button>

            </div>,

            document.body

        );

    };


    /* =====================================================
       INITIAL LOADER
    ====================================================== */

    if (
        loading &&
        admins.length === 0
    ) {

        return (

            <div className="bg-main min-h-[calc(100vh-80px)] p-4 sm:p-6">

                <div className="mx-auto max-w-7xl">

                    <div className="mb-6">

                        <div className="h-8 w-40 animate-pulse rounded bg-gray-200" />

                        <div className="mt-2 h-4 w-64 animate-pulse rounded bg-gray-200" />

                    </div>


                    <div className="card overflow-hidden rounded-2xl border border-gray-100 shadow-sm">

                        <div className="space-y-4 p-5">

                            {[1, 2, 3, 4, 5].map(
                                (item) => (

                                    <div
                                        key={item}
                                        className="flex animate-pulse items-center gap-4"
                                    >

                                        <div className="h-11 w-11 rounded-full bg-gray-200" />


                                        <div className="flex-1">

                                            <div className="h-4 w-40 rounded bg-gray-200" />

                                            <div className="mt-2 h-3 w-56 rounded bg-gray-200" />

                                        </div>


                                        <div className="hidden h-6 w-20 rounded-full bg-gray-200 sm:block" />

                                        <div className="hidden h-6 w-20 rounded-full bg-gray-200 sm:block" />

                                    </div>

                                )
                            )}

                        </div>

                    </div>

                </div>

            </div>

        );

    }


    /* =====================================================
       ERROR STATE
    ====================================================== */

    if (
        error &&
        admins.length === 0
    ) {

        return (

            <div className="bg-main min-h-[calc(100vh-80px)] p-4 sm:p-6">

                <div className="mx-auto flex min-h-[500px] max-w-7xl items-center justify-center">

                    <div className="card w-full max-w-md rounded-2xl border border-gray-100 p-8 text-center shadow-sm">

                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">

                            <AlertCircle size={28} />

                        </div>


                        <h2 className="text-primary text-lg font-semibold">

                            Failed to load admins

                        </h2>


                        <p className="text-muted mt-2 text-sm">

                            {error}

                        </p>


                        <button
                            onClick={handleRefresh}
                            className="button-primary mt-6 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium"
                        >

                            <RefreshCw size={16} />

                            Try Again

                        </button>

                    </div>

                </div>

            </div>

        );

    }


    /* =====================================================
       MAIN
    ====================================================== */

    return (

        <div className="bg-main min-h-[calc(100vh-80px)] w-full p-4 sm:p-6">

            <div className="mx-auto max-w-7xl">


                {/* =====================================================
                   HEADER
                ====================================================== */}

                <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <div className="flex items-center gap-3">

                            <div className="bg-accent flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm">

                                <Users size={22} />

                            </div>


                            <div>

                                <h1 className="text-primary text-2xl font-bold sm:text-3xl">

                                    Admins

                                </h1>


                                <p className="text-muted mt-1 text-sm">

                                    Manage administrators, managers and employees

                                </p>

                            </div>

                        </div>

                    </div>


                    <div className="flex justify-end items-center gap-3">

                        <button onClick={(e) => navigate("/dashboard/create-admin")} className="button-primary px-3 py-2 rounded-md flex justify-center items-center"> <Plus /> Create Admin</button>

                        <button
                            onClick={handleRefresh}
                            disabled={loading}
                            className="
                            button-secondary
                            inline-flex
                            w-fit
                            items-center
                            gap-2
                            rounded-lg
                            px-4
                            py-2.5
                            text-sm
                            font-medium
                            transition
                            disabled:cursor-not-allowed
                            disabled:opacity-60
                        "
                        >

                            <RefreshCw
                                size={16}
                                className={
                                    loading
                                        ? "animate-spin"
                                        : ""
                                }
                            />

                            Refresh

                        </button>

                    </div>

                </div>


                {/* =====================================================
                   STATS
                ====================================================== */}

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">


                    {/* TOTAL */}

                    <div className="card rounded-2xl border border-gray-100 p-5 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-muted text-sm">

                                    Total Loaded

                                </p>


                                <h3 className="text-primary mt-1 text-2xl font-bold">

                                    {admins.length}

                                </h3>

                            </div>


                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-accent">

                                <Users size={20} />

                            </div>

                        </div>

                    </div>


                    {/* ACTIVE */}

                    <div className="card rounded-2xl border border-gray-100 p-5 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-muted text-sm">

                                    Active

                                </p>


                                <h3 className="mt-1 text-2xl font-bold text-green-600">

                                    {
                                        admins.filter(
                                            (admin) =>
                                                admin.status ===
                                                "active"
                                        ).length
                                    }

                                </h3>

                            </div>


                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">

                                <UserCheck size={20} />

                            </div>

                        </div>

                    </div>


                    {/* MANAGERS */}

                    <div className="card rounded-2xl border border-gray-100 p-5 shadow-sm">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-muted text-sm">

                                    Managers

                                </p>


                                <h3 className="mt-1 text-2xl font-bold text-blue-600">

                                    {
                                        admins.filter(
                                            (admin) =>
                                                admin.role ===
                                                "manager"
                                        ).length
                                    }

                                </h3>

                            </div>


                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

                                <UsersRound size={20} />

                            </div>

                        </div>

                    </div>

                </div>


                {/* =====================================================
                   SEARCH
                ====================================================== */}

                <div className="card mb-5 rounded-2xl border border-gray-100 p-4 shadow-sm">

                    <div className="flex flex-col gap-3 sm:flex-row">


                        <div className="relative flex-1">

                            <Search
                                size={18}
                                className="text-muted absolute left-3 top-1/2 -translate-y-1/2"
                            />


                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                                placeholder="Search by name, email, phone or role..."
                                className="
                                    text-primary
                                    w-full
                                    rounded-lg
                                    border
                                    border-gray-200
                                    bg-white
                                    py-2.5
                                    pl-10
                                    pr-4
                                    text-sm
                                    outline-none
                                    transition
                                    focus:border-purple-400
                                    focus:ring-2
                                    focus:ring-purple-100
                                "
                            />

                        </div>


                        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2.5">

                            <Users
                                size={16}
                                className="text-muted"
                            />


                            <span className="text-primary text-sm font-medium">

                                {filteredAdmins.length}
                                {" "}
                                users

                            </span>

                        </div>

                    </div>

                </div>


                {/* =====================================================
                   DESKTOP TABLE
                ====================================================== */}

                <div className="card hidden overflow-hidden rounded-2xl border border-gray-100 shadow-sm md:block">

                    <div className="overflow-x-auto">

                        <table className="w-full min-w-[850px]">

                            <thead>

                                <tr className="border-b border-gray-100 bg-gray-50/70">


                                    <th className="text-muted px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide">

                                        Admin

                                    </th>


                                    <th className="text-muted px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide">

                                        Contact

                                    </th>


                                    <th className="text-muted px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide">

                                        Role

                                    </th>


                                    <th className="text-muted px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide">

                                        Status

                                    </th>


                                    <th className="text-muted px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide">

                                        Action

                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredAdmins.map(
                                    (admin) => (

                                        <tr
                                            key={admin._id}
                                            className="
                                                border-b
                                                border-gray-100
                                                transition
                                                hover:bg-gray-50/70
                                            "
                                        >


                                            {/* ADMIN */}

                                            <td className="px-6 py-4">

                                                <div className="flex items-center gap-3">

                                                    <div className="bg-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">

                                                        {admin.name
                                                            ?.charAt(0)
                                                            ?.toUpperCase()}

                                                    </div>


                                                    <div className="min-w-0">

                                                        <p className="text-primary truncate text-sm font-semibold">

                                                            {admin.name}

                                                        </p>


                                                        <p className="text-muted mt-0.5 text-xs">

                                                            ID:
                                                            {" "}
                                                            {admin._id.slice(
                                                                -8
                                                            )}

                                                        </p>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* CONTACT */}

                                            <td className="px-6 py-4">

                                                <div className="space-y-1.5">

                                                    <div className="flex items-center gap-2">

                                                        <Mail
                                                            size={14}
                                                            className="text-muted shrink-0"
                                                        />


                                                        <span className="text-primary max-w-[220px] truncate text-sm">

                                                            {admin.email}

                                                        </span>

                                                    </div>


                                                    <div className="flex items-center gap-2">

                                                        <Phone
                                                            size={14}
                                                            className="text-muted shrink-0"
                                                        />


                                                        <span className="text-muted text-xs">

                                                            {admin.phone ||
                                                                "No phone"}

                                                        </span>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* ROLE */}

                                            <td className="px-6 py-4">

                                                {getRoleBadge(
                                                    admin.role
                                                )}

                                            </td>


                                            {/* STATUS */}

                                            <td className="px-6 py-4">

                                                {getStatusBadge(
                                                    admin.status
                                                )}

                                            </td>


                                            {/* ACTION */}

                                            <td className="px-6 py-4">

                                                <div className="flex justify-end">

                                                    <button
                                                        data-admin-action-button
                                                        onClick={(event) =>
                                                            handleOpenMenu(
                                                                event,
                                                                admin._id
                                                            )
                                                        }
                                                        className="
                                                            button-secondary
                                                            flex
                                                            h-9
                                                            w-9
                                                            items-center
                                                            justify-center
                                                            rounded-lg
                                                        "
                                                        aria-label="Admin actions"
                                                    >

                                                        <MoreVertical
                                                            size={17}
                                                        />

                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>


                {/* =====================================================
                   MOBILE CARDS
                ====================================================== */}

                <div className="space-y-3 md:hidden">

                    {filteredAdmins.map(
                        (admin) => (

                            <div
                                key={admin._id}
                                className="
                                    card
                                    rounded-2xl
                                    border
                                    border-gray-100
                                    p-4
                                    shadow-sm
                                "
                            >

                                <div className="flex items-start justify-between gap-3">


                                    <div className="flex min-w-0 items-center gap-3">

                                        <div className="bg-accent flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">

                                            {admin.name
                                                ?.charAt(0)
                                                ?.toUpperCase()}

                                        </div>


                                        <div className="min-w-0">

                                            <h3 className="text-primary truncate text-sm font-semibold">

                                                {admin.name}

                                            </h3>


                                            <p className="text-muted mt-0.5 truncate text-xs">

                                                {admin.email}

                                            </p>

                                        </div>

                                    </div>


                                    <button
                                        onClick={() => {

                                            /*
                                             * Mobile uses inline
                                             * menu, so simply toggle.
                                             */
                                            setOpenMenu(
                                                openMenu ===
                                                    admin._id
                                                    ? null
                                                    : admin._id
                                            );

                                        }}
                                        className="
                                            button-secondary
                                            flex
                                            h-9
                                            w-9
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-lg
                                        "
                                        aria-label="Admin actions"
                                    >

                                        <MoreVertical
                                            size={17}
                                        />

                                    </button>

                                </div>


                                <div className="my-4 border-t border-gray-100" />


                                <div className="grid grid-cols-2 gap-3">


                                    <div>

                                        <p className="text-muted mb-1.5 text-xs">

                                            Role

                                        </p>


                                        {getRoleBadge(
                                            admin.role
                                        )}

                                    </div>


                                    <div>

                                        <p className="text-muted mb-1.5 text-xs">

                                            Status

                                        </p>


                                        {getStatusBadge(
                                            admin.status
                                        )}

                                    </div>

                                </div>


                                <div className="mt-4 space-y-2">


                                    <div className="flex items-center gap-2">

                                        <Phone
                                            size={14}
                                            className="text-muted"
                                        />


                                        <span className="text-primary text-xs">

                                            {admin.phone ||
                                                "No phone number"}

                                        </span>

                                    </div>


                                    <div className="flex items-center gap-2">

                                        <UserRound
                                            size={14}
                                            className="text-muted"
                                        />


                                        <span className="text-muted text-xs">

                                            ID:
                                            {" "}
                                            {admin._id.slice(
                                                -8
                                            )}

                                        </span>

                                    </div>

                                </div>


                                {/* MOBILE ACTION MENU */}

                                {openMenu ===
                                    admin._id && (

                                        <div className="
                                        mt-4
                                        overflow-hidden
                                        rounded-xl
                                        border
                                        border-gray-100
                                        bg-gray-50
                                    ">


                                            <button
                                                onClick={() => {

                                                    navigate("/dashboard/admin-details", {
                                                        state: {
                                                            adminId: admin?._id
                                                        }
                                                    })

                                                    setOpenMenu(
                                                        null
                                                    );

                                                }}
                                                className="
                                                text-primary
                                                flex
                                                w-full
                                                items-center
                                                gap-3
                                                border-b
                                                border-gray-100
                                                px-4
                                                py-3
                                                text-sm
                                                hover:bg-white
                                            "
                                            >

                                                <Eye
                                                    size={16}
                                                />

                                                View Admin

                                            </button>


                                            <button
                                                onClick={() => {

                                                    console.log(
                                                        "Edit admin",
                                                        admin
                                                    );

                                                    setOpenMenu(
                                                        null
                                                    );

                                                }}
                                                className="
                                                text-primary
                                                flex
                                                w-full
                                                items-center
                                                gap-3
                                                border-b
                                                border-gray-100
                                                px-4
                                                py-3
                                                text-sm
                                                hover:bg-white
                                            "
                                            >

                                                <Pencil
                                                    size={16}
                                                />

                                                Edit Admin

                                            </button>


                                            <button
                                                onClick={() => {

                                                    console.log(
                                                        "Change status",
                                                        admin
                                                    );

                                                    setOpenMenu(
                                                        null
                                                    );

                                                }}
                                                className="
                                                flex
                                                w-full
                                                items-center
                                                gap-3
                                                px-4
                                                py-3
                                                text-sm
                                                text-red-600
                                                hover:bg-red-50
                                            "
                                            >

                                                {admin.status ===
                                                    "active" ? (

                                                    <>

                                                        <UserX
                                                            size={16}
                                                        />

                                                        Deactivate

                                                    </>

                                                ) : (

                                                    <>

                                                        <UserCheck
                                                            size={16}
                                                        />

                                                        Activate

                                                    </>

                                                )}

                                            </button>

                                        </div>

                                    )}

                            </div>

                        )
                    )}

                </div>


                {/* =====================================================
                   EMPTY STATE
                ====================================================== */}

                {filteredAdmins.length === 0 &&
                    !loading && (

                        <div className="card mt-4 rounded-2xl border border-gray-100 p-10 text-center shadow-sm">

                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-500">

                                <Inbox
                                    size={26}
                                />

                            </div>


                            <h3 className="text-primary font-semibold">

                                No admins found

                            </h3>


                            <p className="text-muted mt-1 text-sm">

                                Try changing your search query.

                            </p>

                        </div>

                    )}


                {/* =====================================================
                   LOAD MORE
                ====================================================== */}

                {filteredAdmins.length > 0 &&
                    page < totalPage && (

                        <div className="mt-6 flex justify-center">

                            <button
                                onClick={
                                    handleLoadMore
                                }
                                disabled={
                                    loadingMore
                                }
                                className="
                                    button-primary
                                    inline-flex
                                    min-w-[150px]
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-lg
                                    px-5
                                    py-2.5
                                    text-sm
                                    font-medium
                                    shadow-sm
                                    transition
                                    disabled:cursor-not-allowed
                                    disabled:opacity-60
                                "
                            >

                                {loadingMore ? (

                                    <>

                                        <Loader2
                                            size={17}
                                            className="animate-spin"
                                        />

                                        Loading...

                                    </>

                                ) : (

                                    <>

                                        <ChevronDown
                                            size={17}
                                        />

                                        Load More

                                    </>

                                )}

                            </button>

                        </div>

                    )}


                {/* =====================================================
                   ALL DATA LOADED
                ====================================================== */}

                {admins.length > 0 &&
                    page >= totalPage && (

                        <div className="text-muted py-6 text-center text-xs">

                            You've reached the end of the admin list.

                        </div>

                    )}


                {/* =====================================================
                   LOAD MORE ERROR
                ====================================================== */}

                {error &&
                    admins.length > 0 && (

                        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-red-600">

                            <AlertCircle
                                size={16}
                            />

                            {error}

                        </div>

                    )}


                {/* =====================================================
                   DESKTOP PORTAL ACTION MENU
                ====================================================== */}

                {renderActionMenu()}

            </div>

        </div>

    );

};


export default Admins;