import React, { useEffect, useState } from "react";
import {
  UserRound,
  Bell,
  ShieldCheck,
  LockKeyhole,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Mail,
  User,
  Info,
} from "lucide-react";

import { getProfile } from "../services/AuthApi";

const DEFAULT_PREFERENCES = {
  safetyAlerts: true,
  incidentUpdates: true,
  emailNotifications: false,
  locationSharing: false,
};

function Settings() {
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState("");

  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem(
        "safeher-settings-preferences"
      );

      return saved
        ? { ...DEFAULT_PREFERENCES, ...JSON.parse(saved) }
        : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  const [saveMessage, setSaveMessage] = useState("");

  // Load logged-in user's profile
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const result = await getProfile();
        setProfile(result.user);
      } catch (error) {
        setProfileError(
          error.response?.data?.message ||
            "Unable to load your profile. Please log in again."
        );
      } finally {
        setProfileLoading(false);
      }
    };

    loadProfile();
  }, []);

  // Handle preference changes
  const handlePreferenceChange = (event) => {
    const { name, checked } = event.target;

    setPreferences((current) => ({
      ...current,
      [name]: checked,
    }));

    setSaveMessage("");
  };

  // Save preferences in browser
  const savePreferences = () => {
    try {
      localStorage.setItem(
        "safeher-settings-preferences",
        JSON.stringify(preferences)
      );

      setSaveMessage(
        "Your preferences have been saved on this device."
      );
    } catch {
      setSaveMessage(
        "Unable to save preferences in this browser."
      );
    }
  };

  const preferenceItems = [
    {
      name: "safetyAlerts",
      title: "Safety Alerts",
      description: "Show safety-related alerts in the application.",
    },
    {
      name: "incidentUpdates",
      title: "Incident Report Updates",
      description: "Keep incident update preferences enabled.",
    },
    {
      name: "emailNotifications",
      title: "Email Notifications",
      description: "Save your preference for receiving email notifications.",
    },
    {
      name: "locationSharing",
      title: "Location Sharing Preference",
      description:
        "Save whether you prefer to share your location. This does not activate location tracking.",
    },
  ];

  return (
    <div className="min-h-screen bg-pink-50 px-4 py-8 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-pink-600">
            SafeHer Account
          </p>

          <h1 className="text-3xl font-bold text-purple-950 sm:text-4xl">
            Settings
          </h1>

          <p className="mt-2 max-w-2xl text-gray-600">
            Manage your profile information and application preferences.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">

          {/* Settings Sidebar */}
          <aside className="h-fit rounded-2xl border border-pink-100 bg-white p-4 shadow-sm">

            <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Settings Menu
            </p>

            <a
              href="#profile"
              className="mb-1 flex items-center gap-3 rounded-xl bg-pink-50 px-3 py-3 font-medium text-purple-900"
            >
              <UserRound size={18} className="text-pink-600" />
              Profile
            </a>

            <a
              href="#notifications"
              className="mb-1 flex items-center gap-3 rounded-xl px-3 py-3 font-medium text-gray-600 transition hover:bg-pink-50 hover:text-purple-900"
            >
              <Bell size={18} />
              Preferences
            </a>

            <a
              href="#security"
              className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium text-gray-600 transition hover:bg-pink-50 hover:text-purple-900"
            >
              <ShieldCheck size={18} />
              Security
            </a>

          </aside>

          <div className="space-y-6">

            {/* Profile Section */}
            <section
              id="profile"
              className="scroll-mt-6 rounded-2xl border border-pink-100 bg-white p-6 shadow-sm sm:p-8"
            >

              <div className="mb-6 flex items-center gap-3">

                <div className="rounded-xl bg-pink-100 p-3 text-pink-600">
                  <UserRound size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-purple-950">
                    Profile Information
                  </h2>

                  <p className="text-sm text-gray-500">
                    Your account details from SafeHer.
                  </p>
                </div>

              </div>

              {profileLoading ? (
                <div className="flex items-center gap-2 py-6 text-gray-500">
                  <Loader2 size={19} className="animate-spin" />
                  Loading profile...
                </div>
              ) : profileError ? (
                <div className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <p>{profileError}</p>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <User size={16} className="text-pink-600" />
                      Full Name
                    </label>

                    <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700">
                      {profile?.name || "Not available"}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <Mail size={16} className="text-pink-600" />
                      Email Address
                    </label>

                    <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700">
                      {profile?.email || "Not available"}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Account Role
                    </label>

                    <div className="inline-flex rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold capitalize text-purple-800">
                      {profile?.role || "Member"}
                    </div>
                  </div>

                </div>
              )}

              <div className="mt-5 flex items-start gap-2 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
                <Info size={18} className="mt-0.5 shrink-0" />

                <p>
                  Profile details are currently read-only.
                  The existing backend provides profile viewing,
                  but does not yet provide an update profile endpoint.
                </p>
              </div>

            </section>

            {/* Preferences Section */}
            <section
              id="notifications"
              className="scroll-mt-6 rounded-2xl border border-pink-100 bg-white p-6 shadow-sm sm:p-8"
            >

              <div className="mb-6 flex items-center gap-3">

                <div className="rounded-xl bg-pink-100 p-3 text-pink-600">
                  <Bell size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-purple-950">
                    Preferences
                  </h2>

                  <p className="text-sm text-gray-500">
                    Choose your preferred application settings.
                  </p>
                </div>

              </div>

              <div className="divide-y divide-gray-100">

                {preferenceItems.map((item) => (
                  <label
                    key={item.name}
                    className="flex cursor-pointer items-center justify-between gap-4 py-4"
                  >

                    <span>
                      <span className="block font-semibold text-gray-800">
                        {item.title}
                      </span>

                      <span className="mt-1 block text-sm text-gray-500">
                        {item.description}
                      </span>
                    </span>

                    <input
                      type="checkbox"
                      name={item.name}
                      checked={Boolean(preferences[item.name])}
                      onChange={handlePreferenceChange}
                      className="h-5 w-5 shrink-0 cursor-pointer accent-pink-600"
                    />

                  </label>
                ))}

              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">

                <button
                  type="button"
                  onClick={savePreferences}
                  className="inline-flex items-center gap-2 rounded-xl bg-pink-600 px-5 py-3 font-semibold text-white transition hover:bg-pink-700"
                >
                  <Save size={18} />
                  Save Preferences
                </button>

                {saveMessage && (
                  <p className="flex items-center gap-2 text-sm font-medium text-green-700">
                    <CheckCircle2 size={17} />
                    {saveMessage}
                  </p>
                )}

              </div>

              <p className="mt-4 text-xs text-gray-400">
                These preferences are saved in this browser only.
                They do not yet control email delivery or backend notification services.
              </p>

            </section>

            {/* Security Section */}
            <section
              id="security"
              className="scroll-mt-6 rounded-2xl border border-pink-100 bg-white p-6 shadow-sm sm:p-8"
            >

              <div className="mb-4 flex items-center gap-3">

                <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                  <LockKeyhole size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-purple-950">
                    Security
                  </h2>

                  <p className="text-sm text-gray-500">
                    Keep your SafeHer account protected.
                  </p>
                </div>

              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                Password changing and two-factor authentication
                are not available in the current backend.
                We can add these securely after implementing
                and testing the required backend APIs.
              </div>

            </section>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;