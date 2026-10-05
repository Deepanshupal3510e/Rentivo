import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import Axios from "../../../../config/axios";
import api from "../../../../config/api";
import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  ShieldCheck,
  Users,
  CalendarDays,
  Clock,
  CircleCheck,
  CircleX,
  UserRoundCog,
} from "lucide-react";

import logo from "../../../../assets/logos/brand_logo.png";

const ViewAdminDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState(null);

  const handleFetchData = async (adminId) => {
    setLoading(true);

    try {
      const res = await Axios.post(api.admin.details, {
        adminId,
      });

      console.log(res, "this is response...");

      if (res?.data?.success) {
        setAdmin(res.data.admin);
      } else {
        toast.error(
          res?.data?.message || "Unable to fetch admin details"
        );
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to fetch admin data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const adminId = location.state?.adminId;

    if (adminId) {
      handleFetchData(adminId);
    } else {
      navigate(-1);
    }
  }, [location.state, navigate]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getInitials = (name = "") => {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join("");
  };

  const getRoleLabel = (role) => {
    if (!role) return "N/A";

    return role
      .split("_")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      )
      .join(" ");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-main flex items-center justify-center">
        <div className="flex flex-col items-center gap-5">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-24 h-24 rounded-full border-4 border-accent/20 border-t-[#7C3AED] animate-spin" />

            <img
              src={logo}
              alt="Loading"
              className="w-14 h-14 object-contain"
            />
          </div>

          <div className="text-center">
            <p className="text-primary font-semibold">
              Loading admin details
            </p>

            <p className="text-muted text-sm mt-1">
              Please wait...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="min-h-screen bg-main flex items-center justify-center px-4">
        <div className="card border border-gray-200 rounded-2xl p-8 text-center max-w-md w-full">
          <div className="w-14 h-14 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
            <User className="w-7 h-7 text-muted" />
          </div>

          <h2 className="text-primary text-lg font-semibold mt-4">
            Admin not found
          </h2>

          <p className="text-muted text-sm mt-2">
            We couldn't find the requested admin details.
          </p>

          <button
            onClick={() => navigate(-1)}
            className="button-primary px-5 py-2.5 rounded-lg mt-6 text-sm font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const isActive = admin.status === "active";

  return (
    <div className="min-h-screen bg-main px-4 py-6 md:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <button
              onClick={() => navigate(-1)}
              className="button-secondary inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition"
            >
              <ArrowLeft size={17} />
              Back
            </button>

            <div className="mt-5">
              <h1 className="text-primary text-2xl md:text-3xl font-bold">
                Admin Details
              </h1>

              <p className="text-muted text-sm mt-1">
                View account information and access details.
              </p>
            </div>
          </div>
        </div>

        {/* Profile Header Card */}
        <div className="card border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="h-24 bg-primary relative">
            <div className="absolute inset-0 opacity-10 bg-accent" />
          </div>

          <div className="px-5 mt-13 md:px-8 pb-7">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 -mt-10">

              {/* Profile */}
              <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                <div className="w-20 h-20 rounded-2xl bg-accent border-4 border-white shadow-md flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {getInitials(admin.name)}
                  </span>
                </div>

                <div className="pb-1">
                  <h2 className="text-primary text-xl md:text-2xl font-bold">
                    {admin.name}
                  </h2>

                  <p className="text-muted text-sm mt-1">
                    {admin.email}
                  </p>
                </div>
              </div>

              {/* Status */}
              <div className="pb-1">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${
                    isActive
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {isActive ? (
                    <CircleCheck size={14} />
                  ) : (
                    <CircleX size={14} />
                  )}

                  {admin.status?.toUpperCase()}
                </div>
              </div>
            </div>

            {/* Quick Information */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">

              <div className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-accent" />
                  </div>

                  <div>
                    <p className="text-muted text-xs">
                      Role
                    </p>

                    <p className="text-primary font-semibold text-sm mt-0.5">
                      {getRoleLabel(admin.role)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center">
                    <Users className="w-5 h-5 text-accent" />
                  </div>

                  <div>
                    <p className="text-muted text-xs">
                      Team
                    </p>

                    <p className="text-primary font-semibold text-sm mt-0.5">
                      {admin.team || "Not assigned"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center">
                    <CalendarDays className="w-5 h-5 text-accent" />
                  </div>

                  <div>
                    <p className="text-muted text-xs">
                      Joined
                    </p>

                    <p className="text-primary font-semibold text-sm mt-0.5">
                      {formatDate(admin.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

          {/* Contact Information */}
          <div className="card border border-gray-200 rounded-2xl shadow-sm">
            <div className="p-5 md:p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <User className="w-5 h-5 text-accent" />
                </div>

                <div>
                  <h3 className="text-primary font-semibold">
                    Contact Information
                  </h3>

                  <p className="text-muted text-xs mt-0.5">
                    Basic contact details
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 md:p-6 space-y-5">

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-muted" />
                </div>

                <div className="min-w-0">
                  <p className="text-muted text-xs">
                    Email Address
                  </p>

                  <p className="text-primary text-sm font-medium truncate mt-1">
                    {admin.email || "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-muted" />
                </div>

                <div>
                  <p className="text-muted text-xs">
                    Phone Number
                  </p>

                  <p className="text-primary text-sm font-medium mt-1">
                    {admin.phone || "N/A"}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Account Information */}
          <div className="card border border-gray-200 rounded-2xl shadow-sm">
            <div className="p-5 md:p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <UserRoundCog className="w-5 h-5 text-accent" />
                </div>

                <div>
                  <h3 className="text-primary font-semibold">
                    Account Information
                  </h3>

                  <p className="text-muted text-xs mt-0.5">
                    Account and access details
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 md:p-6 space-y-5">

              <div className="flex items-center justify-between gap-4">
                <span className="text-muted text-sm">
                  Role
                </span>

                <span className="px-3 py-1 rounded-full bg-purple-50 text-accent text-xs font-semibold">
                  {getRoleLabel(admin.role)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-muted text-sm">
                  Status
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    isActive
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {admin.status || "N/A"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-muted text-sm">
                  Team
                </span>

                <span className="text-primary text-sm font-medium">
                  {admin.team || "Not assigned"}
                </span>
              </div>

            </div>
          </div>

          {/* Activity Information */}
          <div className="card border border-gray-200 rounded-2xl shadow-sm lg:col-span-2">
            <div className="p-5 md:p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-accent" />
                </div>

                <div>
                  <h3 className="text-primary font-semibold">
                    Account Activity
                  </h3>

                  <p className="text-muted text-xs mt-0.5">
                    Important account timestamps
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0">

              <div className="p-5 md:p-6 border-b md:border-b-0 md:border-r border-gray-200">
                <p className="text-muted text-xs">
                  Account Created
                </p>

                <p className="text-primary font-medium text-sm mt-2">
                  {formatDateTime(admin.createdAt)}
                </p>
              </div>

              <div className="p-5 md:p-6 border-b md:border-b-0 md:border-r border-gray-200">
                <p className="text-muted text-xs">
                  Last Updated
                </p>

                <p className="text-primary font-medium text-sm mt-2">
                  {formatDateTime(admin.updatedAt)}
                </p>
              </div>

              <div className="p-5 md:p-6">
                <p className="text-muted text-xs">
                  Last Login
                </p>

                <p className="text-primary font-medium text-sm mt-2">
                  {admin.lastLoginAt
                    ? formatDateTime(admin.lastLoginAt)
                    : "Never logged in"}
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Admin ID */}
        <div className="mt-6 mb-8">
          <div className="card border border-gray-200 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span className="text-muted text-xs">
              Admin ID
            </span>

            <span className="text-primary text-xs font-mono break-all">
              {admin._id}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ViewAdminDetails;