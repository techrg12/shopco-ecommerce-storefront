import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { LogOut, MapPin, Moon, Package, Plus, Settings, Sun, Trash2, UserRound, X } from "lucide-react";
import { toast } from "sonner";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import ControlledInput from "../../common/ControlledInput";
import EmptyState from "../../common/EmptyState";
import { addressSchema } from "../../schemas/CheckoutSchema";
import { useAddressStore } from "../../stores/useAddressStore";
import { useAuthStore } from "../../stores/useAuthStore";
import { useOrderStore } from "../../stores/useOrderStore";
import { useThemeStore } from "../../stores/useThemeStore";
import type { AddressFormValues } from "../../types/Form";
import { formatPrice } from "../../utils/pricing";

const TABS = [
  { id: "profile", label: "Personal Profile", icon: UserRound },
  { id: "orders", label: "My Orders", icon: Package },
  { id: "addresses", label: "Saved Addresses", icon: MapPin },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

type TabId = typeof TABS[number]["id"];

const isTabId = (value: string | null): value is TabId => TABS.some((tab) => tab.id === value);

const Panel = ({ title, action, children }: { title: string, action?: React.ReactNode, children: React.ReactNode }) => (
  <section className="card p-6 sm:p-8">
    <div className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-4">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      {action}
    </div>
    {children}
  </section>
);

const ReadOnlyField = ({ label, value }: { label: string, value: string }) => (
  <div>
    <span className="field-label">{label}</span>
    <p className="flex h-12 items-center rounded-2xl bg-mist px-4 text-sm">{value}</p>
  </div>
);

const ProfileTab = () => {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return (
      <Panel title="Personal Information">
        <p className="text-sm text-muted">Sign in to see and manage your personal details.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/login" className="btn btn-primary">Sign in</Link>
          <Link to="/register" className="btn btn-outline">Create an account</Link>
        </div>
      </Panel>
    );
  }

  return (
    <Panel title="Personal Information">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ReadOnlyField label="First Name" value={user.first_name} />
        <ReadOnlyField label="Last Name" value={user.last_name} />
        <div className="sm:col-span-2">
          <ReadOnlyField label="Email Address" value={user.email} />
        </div>
      </div>
    </Panel>
  );
};

const OrdersTab = () => {
  const orders = useOrderStore((state) => state.orders);

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={Package}
        title="No orders yet"
        text="When you place an order it will show up here."
        action={<Link to="/shop" className="btn btn-primary">Start shopping</Link>}
      />
    );
  }

  return (
    <Panel title="Order History">
      <ul className="space-y-4">
        {orders.map((order) => (
          <li key={order.id}>
            <Link to={`/order/${order.id}`} className="block rounded-2xl border border-line p-5 transition-colors hover:border-ink">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 text-sm">
                <span><span className="text-muted">Order</span> <span className="font-semibold">{order.id}</span></span>
                <span className="text-muted">{new Date(order.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</span>
                <span className="chip border-transparent bg-mist"><span className="size-2 rounded-full bg-amber-500" />{order.status}</span>
              </div>
              <div className="flex items-center justify-between gap-4 pt-4">
                <div className="flex -space-x-3">
                  {order.items.slice(0, 4).map((item) => (
                    <img key={item.id} src={item.image} alt={item.title} className="size-12 rounded-xl bg-mist object-cover ring-2 ring-white" />
                  ))}
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted">{order.items.reduce((count, item) => count + item.count, 0)} items</p>
                  <p className="font-display text-lg font-bold tabular-nums">{formatPrice(order.totals.total)}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
};

const AddressModal = ({ onClose }: { onClose: () => void }) => {
  const addAddress = useAddressStore((state) => state.addAddress);
  const { control, handleSubmit, formState: { errors } } = useForm<AddressFormValues>({
    mode: "onTouched",
    resolver: zodResolver(addressSchema),
    defaultValues: { label: "", street: "", city: "", state: "", zipCode: "", country: "" },
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const onSubmit = (values: AddressFormValues) => {
    addAddress(values);
    toast.success("Address saved");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <motion.div className="absolute inset-0 bg-black/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="address-modal-title"
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-4xl bg-white shadow-float sm:rounded-4xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h3 id="address-modal-title" className="font-display text-lg font-bold">Add a new address</h3>
          <button type="button" onClick={onClose} className="btn-icon -mr-2" aria-label="Close">
            <X className="size-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 p-6 sm:grid-cols-2" noValidate>
          <div className="sm:col-span-2"><ControlledInput name="label" control={control} errors={errors} label="Address name" placeholder="e.g. Home, Office" type="text" /></div>
          <div className="sm:col-span-2"><ControlledInput name="street" control={control} errors={errors} label="Street address" placeholder="House number, street, area" type="text" /></div>
          <ControlledInput name="city" control={control} errors={errors} label="City" placeholder="City" type="text" />
          <ControlledInput name="state" control={control} errors={errors} label="State / Region" placeholder="State" type="text" />
          <ControlledInput name="zipCode" control={control} errors={errors} label="Zip code" placeholder="Zip code" type="text" />
          <ControlledInput name="country" control={control} errors={errors} label="Country" placeholder="Country" type="text" />
          <div className="mt-2 flex justify-end gap-2 border-t border-line pt-5 sm:col-span-2">
            <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
            <button type="submit" className="btn btn-primary">Save address</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const AddressesTab = () => {
  const { addresses, defaultAddressId, removeAddress, setDefaultAddress } = useAddressStore((state) => state);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Panel
        title="Saved Addresses"
        action={
          <button type="button" onClick={() => setIsModalOpen(true)} className="btn btn-primary btn-sm">
            <Plus className="size-4" /> Add address
          </button>
        }
      >
        {addresses.length === 0 ? (
          <p className="text-sm text-muted">No saved addresses yet. Your default address fills in checkout for you.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {addresses.map((address) => {
              const isDefault = address.id === defaultAddressId;
              return (
                <li key={address.id} className={`relative rounded-2xl border p-5 ${isDefault ? "border-ink" : "border-line"}`}>
                  {isDefault && <span className="absolute top-4 right-4 rounded-full bg-ink px-2 py-0.5 text-[11px] font-semibold text-white">Default</span>}
                  <h3 className="mb-1 font-semibold">{address.label}</h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {address.street}<br />
                    {address.city}, {address.state} {address.zipCode}<br />
                    {address.country}
                  </p>
                  <div className="mt-4 flex gap-2">
                    {!isDefault && (
                      <button type="button" onClick={() => setDefaultAddress(address.id)} className="btn btn-outline btn-sm">Set as default</button>
                    )}
                    <button
                      type="button"
                      onClick={() => { removeAddress(address.id); toast("Address removed"); }}
                      className="btn btn-ghost btn-sm text-muted hover:bg-accent-soft hover:text-accent"
                    >
                      <Trash2 className="size-4" /> Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
      <AnimatePresence>{isModalOpen && <AddressModal onClose={() => setIsModalOpen(false)} />}</AnimatePresence>
    </>
  );
};

const SettingsTab = () => {
  const { theme, toggleTheme } = useThemeStore((state) => state);
  const isDark = theme === "dark";

  return (
    <Panel title="Settings">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-medium">Dark mode</p>
          <p className="text-sm text-muted">Switch between a light and a dark look.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          onClick={toggleTheme}
          className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${isDark ? "bg-ink" : "bg-line"}`}
        >
          <span className={`absolute top-1 left-1 flex size-6 items-center justify-center rounded-full bg-white shadow-soft transition-transform duration-200 ${isDark ? "translate-x-6" : ""}`}>
            {isDark ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
          </span>
        </button>
      </div>
      <div className="mt-6 border-t border-line pt-6">
        <p className="font-medium">Password</p>
        <p className="mt-1 text-sm text-muted">Changing your password will be available once the account API is ready.</p>
      </div>
    </Panel>
  );
};

const Profile = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, isAuthenticated, logOut } = useAuthStore((state) => state);
  const tabParam = searchParams.get("tab");
  const activeTab: TabId = isTabId(tabParam) ? tabParam : "profile";

  const initials = user ? `${user.first_name.charAt(0)}${user.last_name.charAt(0)}` : "";

  const handleLogout = () => {
    logOut();
    toast.success("You've been signed out");
    navigate("/");
  };

  return (
    <Container className="pt-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "My Account" }]} />
      <div className="mb-8">
        <h1 className="display-title text-4xl md:text-5xl">My Account</h1>
        <p className="mt-2 text-sm text-muted">Manage your profile, orders, addresses and preferences.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
        <aside className="flex flex-col gap-4">
          <div className="card flex items-center gap-4 p-5">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg font-bold text-white uppercase">
              {initials || <UserRound className="size-6" />}
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold">{user ? `${user.first_name} ${user.last_name}` : "Guest"}</p>
              <p className="truncate text-sm text-muted">{user ? user.email : "Not signed in"}</p>
            </div>
          </div>

          <nav className="card no-scrollbar flex gap-1 overflow-x-auto p-2 lg:flex-col" aria-label="Account sections">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSearchParams({ tab: id }, { replace: true })}
                aria-current={activeTab === id ? "page" : undefined}
                className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === id ? "bg-ink text-white" : "text-muted hover:bg-mist hover:text-ink"}`}
              >
                <Icon className="size-[18px]" />
                {label}
              </button>
            ))}
            {isAuthenticated && (
              <>
                <div className="my-1 hidden h-px bg-line lg:block" />
                <button type="button" onClick={handleLogout} className="flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium whitespace-nowrap text-accent transition-colors hover:bg-accent-soft">
                  <LogOut className="size-[18px]" />
                  Log out
                </button>
              </>
            )}
          </nav>
        </aside>

        <div>
          {activeTab === "profile" && <ProfileTab />}
          {activeTab === "orders" && <OrdersTab />}
          {activeTab === "addresses" && <AddressesTab />}
          {activeTab === "settings" && <SettingsTab />}
        </div>
      </div>
    </Container>
  );
};

export default Profile;
