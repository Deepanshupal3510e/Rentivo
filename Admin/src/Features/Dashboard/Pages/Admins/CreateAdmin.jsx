
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import {
    UserPlus,
    User,
    Mail,
    Phone,
    ShieldCheck,
    CheckCircle2,
    AlertCircle,
    Trophy,
    LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";
import Axios from "../../../../config/axios";
import api from "../../../../config/api";
import { useNavigate } from "react-router-dom";

const CreateAdmin = () => {
    const admin = useSelector((state) => state.admin);

    const [loading, setLoading] = useState(false)

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        role: "",
    });

    const navigate = useNavigate()

    const [errors, setErrors] = useState({});

    const availableRoles = useMemo(() => {
        if (admin?.accountType === "super_admin") {
            return ["manager", "member"];
        }

        if (admin?.accountType === "admin") {
            return ["member"];
        }

        return [];
    }, [admin?.accountType]);

    const canCreate = useMemo(() => {
        return admin?.permissions?.admin?.creation === true;
    }, [admin]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const handleRoleSelect = (role) => {
        setForm((prev) => ({
            ...prev,
            role,
        }));

        setErrors((prev) => ({
            ...prev,
            role: "",
        }));
    };

    const validate = () => {
        const newErrors = {};

        if (!form.role) {
            newErrors.role = "Please select a role";
        }

        if (!form.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
            newErrors.email = "Enter a valid email";
        }

        if (!form.phone.trim()) {
            newErrors.phone = "Phone is required";
        } else if (!/^[0-9]{10}$/.test(form.phone)) {
            newErrors.phone = "Enter a valid 10 digit phone number";
        }

        if (!canCreate) {
            newErrors.role = "You don't have permission to create accounts";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)


        try {
            if (!validate()) return;

            const payload = {
                name: form.name.trim(),
                email: form.email.trim(),
                phone: form.phone.trim(),
                role: form.role,
            };

            const res = await Axios.post(api.admin.create, payload)

            console.log(res , "this is response....")

            if (res?.data?.success) {
                toast.success(res?.data?.message || "Account Created")
                navigate("/dashboard")
            }

        } catch (error) {
            toast.info(error?.response?.data?.message || "Unable to create ")
            console.log(error?.response?.data)
        } finally {
            setLoading(false)
        }





    };

    return (
        <div className="bg-main min-h-full p-4 md:p-6">
            <div className="mx-auto max-w-3xl">
                <div className="card overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
                    <div className="border-b border-gray-100 px-5 py-5 md:px-7">
                        <div className="flex items-center gap-3">
                            <div className="bg-accent flex h-11 w-11 items-center justify-center rounded-xl text-white">
                                <UserPlus size={21} />
                            </div>

                            <div>
                                <h1 className="text-primary text-lg font-semibold md:text-xl">
                                    Create Account
                                </h1>
                                <p className="text-muted mt-1 text-sm">
                                    Create a new account with the available role.
                                </p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-5 md:p-7">
                        <div className="mb-7">
                            <div className="mb-3 flex items-center gap-2">
                                <ShieldCheck className="text-accent" size={18} />
                                <h2 className="text-primary font-medium">
                                    Select Role
                                </h2>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                {availableRoles.map((role) => {
                                    const selected = form.role === role;

                                    return (
                                        <button
                                            key={role}
                                            type="button"
                                            disabled={!canCreate}
                                            onClick={() => handleRoleSelect(role)}
                                            className={`rounded-xl border p-4 text-left transition ${selected
                                                ? "border-accent bg-purple-50"
                                                : "border-gray-200 hover:border-accent"
                                                } ${!canCreate
                                                    ? "cursor-not-allowed opacity-50"
                                                    : ""
                                                }`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-primary font-medium capitalize">
                                                        {role}
                                                    </p>
                                                    <p className="text-muted mt-1 text-xs">
                                                        Create {role} account
                                                    </p>
                                                </div>

                                                {selected && (
                                                    <CheckCircle2
                                                        className="text-accent"
                                                        size={20}
                                                    />
                                                )}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {errors.role && (
                                <p className="mt-2 flex items-center gap-1 text-sm text-red-500">
                                    <AlertCircle size={14} />
                                    {errors.role}
                                </p>
                            )}
                        </div>

                        <div className="mb-7">
                            <h2 className="text-primary mb-4 font-medium">
                                Personal Information
                            </h2>

                            <div className="grid gap-5 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <label className="text-primary mb-2 block text-sm font-medium">
                                        Name
                                    </label>

                                    <div className="relative">
                                        <User
                                            size={18}
                                            className="text-muted absolute left-3 top-1/2 -translate-y-1/2"
                                        />

                                        <input
                                            type="text"
                                            name="name"
                                            disabled={loading}
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Enter full name"
                                            className="text-primary w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 outline-none focus:border-accent focus:ring-2 focus:ring-purple-100"
                                        />
                                    </div>

                                    {errors.name && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-primary mb-2 block text-sm font-medium">
                                        Email
                                    </label>

                                    <div className="relative">
                                        <Mail
                                            size={18}
                                            className="text-muted absolute left-3 top-1/2 -translate-y-1/2"
                                        />

                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            disabled={loading}
                                            onChange={handleChange}
                                            placeholder="Enter email"
                                            className="text-primary w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 outline-none focus:border-accent focus:ring-2 focus:ring-purple-100"
                                        />
                                    </div>

                                    {errors.email && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="text-primary mb-2 block text-sm font-medium">
                                        Phone
                                    </label>

                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="text-muted absolute left-3 top-1/2 -translate-y-1/2"
                                        />

                                        <input
                                            type="tel"
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            disabled={loading}
                                            placeholder="10 digit phone number"
                                            maxLength={10}
                                            className="text-primary w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 outline-none focus:border-accent focus:ring-2 focus:ring-purple-100"
                                        />
                                    </div>

                                    {errors.phone && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.phone}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => {
                                    setForm({
                                        name: "",
                                        email: "",
                                        phone: "",
                                        role: "",
                                    });
                                    setErrors({});
                                }}
                                className="button-secondary rounded-lg px-5 py-2.5 text-sm font-medium"
                            >
                                Reset
                            </button>

                            <button
                                type="submit"
                                disabled={!canCreate || !form.role || loading}
                                className={`rounded-lg px-5 py-2.5 text-sm font-medium flex justify-center items-center transition ${canCreate && form.role
                                    ? "button-primary"
                                    : "cursor-not-allowed bg-gray-200 text-gray-400"
                                    }`}
                            >
                                {loading ? <LoaderCircle
                                    size={18}
                                    className="animate-spin"
                                /> : `Create ${form.role || "Account"}`}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateAdmin;