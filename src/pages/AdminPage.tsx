import type {Session} from '@supabase/supabase-js';
import {
  CheckCircle,
  Edit3,
  Inbox,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import {useCallback, useEffect, useState} from 'react';
import {CarImage} from '../components/CarImage';
import {SetupNotice} from '../components/SetupNotice';
import {AdminLogin} from '../components/admin/AdminLogin';
import {CarFormModal} from '../components/admin/CarFormModal';
import {DeleteConfirmModal} from '../components/admin/DeleteConfirmModal';
import {useLanguage} from '../i18n/LanguageContext';
import {
  createCarAdmin,
  deleteCarAdmin,
  fetchAllCarsAdmin,
  fetchInquiriesAdmin,
  isSupabaseConfigured,
  supabase,
  updateCarAdmin,
  updateCarStatusAdmin,
} from '../lib/supabase';
import {
  type Car,
  type CarInput,
  formatDate,
  formatETB,
  formatMileage,
  type InquiryWithCar,
} from '../types/database';

type AdminTab = 'cars' | 'inquiries';

export function AdminPage() {
  const {t} = useLanguage();
  const [session, setSession] = useState<Session | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(isSupabaseConfigured);

  const [activeTab, setActiveTab] = useState<AdminTab>('cars');
  const [cars, setCars] = useState<Car[]>([]);
  const [inquiries, setInquiries] = useState<InquiryWithCar[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Modals
  const [formOpen, setFormOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [carToDelete, setCarToDelete] = useState<Car | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      setAuthChecking(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({data}) => {
      if (mounted) {
        setSession(data.session ?? null);
        setAuthChecking(false);
      }
    });

    const {data: listener} = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (mounted) {
        setSession(nextSession);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const loadDashboardData = useCallback(async () => {
    if (!session) return;
    setLoadingData(true);
    setError(null);

    try {
      const [carsData, inquiriesData] = await Promise.all([
        fetchAllCarsAdmin(),
        fetchInquiriesAdmin(),
      ]);
      setCars(carsData);
      setInquiries(inquiriesData);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load dashboard data.');
    } finally {
      setLoadingData(false);
    }
  }, [session]);

  useEffect(() => {
    if (session) {
      loadDashboardData();
    }
  }, [session, loadDashboardData]);

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleSaveCar = async (input: CarInput, existingId?: string) => {
    if (existingId) {
      const updated = await updateCarAdmin(existingId, input);
      setCars((prev) => prev.map((c) => (c.id === existingId ? updated : c)));
    } else {
      const created = await createCarAdmin(input);
      setCars((prev) => [created, ...prev]);
    }
  };

  const handleMarkAsSold = async (car: Car) => {
    const nextStatus = car.status === 'available' ? 'sold' : 'available';
    setStatusUpdatingId(car.id);
    setError(null);
    try {
      const updated = await updateCarStatusAdmin(car.id, nextStatus);
      setCars((prev) => prev.map((c) => (c.id === car.id ? updated : c)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update vehicle status.');
    } finally {
      setStatusUpdatingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!carToDelete) return;
    setDeleting(true);
    setError(null);
    try {
      await deleteCarAdmin(carToDelete.id);
      setCars((prev) => prev.filter((c) => c.id !== carToDelete.id));
      setCarToDelete(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete vehicle.');
    } finally {
      setDeleting(false);
    }
  };

  if (!isSupabaseConfigured) {
    return (
      <section className="bg-[var(--color-cloudy)] py-14 min-h-[70vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SetupNotice />
        </div>
      </section>
    );
  }

  if (authChecking) {
    return (
      <section className="bg-[var(--color-cloudy)] min-h-[70vh] flex items-center justify-center">
        <p className="text-sm font-medium text-[var(--color-muted)]">Checking session...</p>
      </section>
    );
  }

  if (!session) {
    return <AdminLogin />;
  }

  const availableCount = cars.filter((c) => c.status === 'available').length;
  const soldCount = cars.filter((c) => c.status === 'sold').length;

  return (
    <div className="bg-[var(--color-cloudy)] min-h-screen py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Dashboard Top Bar */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-ink)]">{t.admin.dashboardTitle}</h1>
            <p className="mt-1 text-xs sm:text-sm text-[var(--color-muted)] tabular-nums">
              {t.admin.signedInAs}{' '}
              <span className="font-medium text-[var(--color-ink)]">{session.user.email}</span>
              <span aria-hidden="true"> · </span>
              {availableCount} {t.admin.availableWord}
              <span aria-hidden="true"> · </span>
              {soldCount} {t.admin.soldWord}
              <span aria-hidden="true"> · </span>
              {inquiries.length}{' '}
              {inquiries.length === 1 ? t.admin.inquirySingular : t.admin.inquiryPlural}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setEditingCar(null);
                setFormOpen(true);
              }}
              className="btn-pop inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-sm font-bold whitespace-nowrap"
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.admin.addCar}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="btn-pop inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-cloudy)] text-sm font-semibold text-[var(--color-ink)] whitespace-nowrap"
            >
              <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.admin.logout}</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div
            role="tablist"
            aria-label="Dashboard sections"
            className="inline-flex items-center gap-1 p-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'cars'}
              onClick={() => setActiveTab('cars')}
              className={`btn-pop px-4 py-2 rounded-md text-sm font-semibold whitespace-nowrap ${
                activeTab === 'cars'
                  ? 'bg-[var(--color-sky)] text-[var(--color-on-sky)]'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              {t.admin.tabVehicles} ({cars.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'inquiries'}
              onClick={() => setActiveTab('inquiries')}
              className={`btn-pop px-4 py-2 rounded-md text-sm font-semibold whitespace-nowrap ${
                activeTab === 'inquiries'
                  ? 'bg-[var(--color-sky)] text-[var(--color-on-sky)]'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              {t.admin.tabInquiries} ({inquiries.length})
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-[var(--color-amber-tint)] border border-[var(--color-amber)]/40 text-sm text-[var(--color-amber-text)] font-medium"
          >
            {error}
          </div>
        )}

        {/* Tab Content */}
        {activeTab === 'cars' ? (
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            {loadingData ? (
              <div className="p-8 text-center text-sm text-[var(--color-muted)]">
                {t.admin.loadingInventory}
              </div>
            ) : cars.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-base font-semibold text-[var(--color-ink)]">
                  {t.admin.noCarsYet}
                </p>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {t.admin.noCarsSubtitle}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEditingCar(null);
                    setFormOpen(true);
                  }}
                  className="btn-pop mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-sm font-bold"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{t.admin.addFirstCar}</span>
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[var(--color-cloudy)] border-b border-[var(--color-border)] text-xs font-semibold text-[var(--color-muted)]">
                      <th className="py-3.5 px-4">{t.admin.colPhoto}</th>
                      <th className="py-3.5 px-4">{t.admin.colVehicle}</th>
                      <th className="py-3.5 px-4">{t.admin.colPrice}</th>
                      <th className="py-3.5 px-4">{t.admin.colStatus}</th>
                      <th className="py-3.5 px-4 text-right">{t.admin.colActions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)] text-sm">
                    {cars.map((car) => {
                      const fullName = `${car.year} ${car.make} ${car.model}`.trim();
                      const isSold = car.status === 'sold';
                      const isUpdating = statusUpdatingId === car.id;

                      return (
                        <tr
                          key={car.id}
                          className="hover:bg-[var(--color-cloudy)]/60 transition-colors"
                        >
                          <td className="py-3 px-4 w-24">
                            <div className="w-20 aspect-[4/3] rounded-md overflow-hidden border border-[var(--color-border)] bg-[var(--color-cloudy)]">
                              <CarImage src={car.images[0]} alt={fullName} />
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-[var(--color-ink)]">{fullName}</p>
                            <p className="text-xs text-[var(--color-muted)] tabular-nums mt-0.5">
                              {formatMileage(car.mileage)} · {car.transmission} · {car.fuel_type}
                            </p>
                          </td>
                          <td className="py-3 px-4 font-bold text-[var(--color-ink)] tabular-nums whitespace-nowrap">
                            {formatETB(car.price)}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            {isSold ? (
                              <span className="inline-block px-2.5 py-1 rounded-md bg-[var(--color-amber)] text-[var(--color-ink)] text-xs font-bold">
                                {t.admin.statusSold}
                              </span>
                            ) : (
                              <span className="inline-block px-2.5 py-1 rounded-md bg-[var(--color-sky-tint)] border border-[var(--color-sky-deep)]/50 text-[var(--color-ink)] text-xs font-semibold">
                                {t.admin.statusAvailable}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingCar(car);
                                  setFormOpen(true);
                                }}
                                className="btn-pop inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-sky-tint)] text-xs font-semibold text-[var(--color-ink)]"
                              >
                                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.admin.edit}</span>
                              </button>

                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() => handleMarkAsSold(car)}
                                className={`btn-pop inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold disabled:opacity-60 ${
                                  isSold
                                    ? 'border-[var(--color-sky-deep)] bg-[var(--color-sky-tint)] hover:bg-[var(--color-sky)] hover:text-[var(--color-on-sky)] text-[var(--color-ink)]'
                                    : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-amber)] hover:text-[var(--color-amber-text)] text-[var(--color-ink)]'
                                }`}
                              >
                                <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>
                                  {isUpdating
                                    ? t.admin.updating
                                    : isSold
                                      ? t.admin.markAvailable
                                      : t.admin.markSold}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setCarToDelete(car)}
                                className="btn-pop inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-amber-tint)] hover:border-[var(--color-amber)]/40 text-xs font-semibold text-[var(--color-amber-text)]"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.admin.delete}</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            {loadingData ? (
              <div className="p-8 text-center text-sm text-[var(--color-muted)]">
                {t.admin.loadingInventory}
              </div>
            ) : inquiries.length === 0 ? (
              <div className="p-10 text-center">
                <Inbox
                  className="w-9 h-9 text-[var(--color-muted)] mx-auto mb-3"
                  aria-hidden="true"
                />
                <p className="text-base font-semibold text-[var(--color-ink)]">
                  {t.admin.noInquiriesYet}
                </p>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {t.admin.noInquiriesSubtitle}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[var(--color-cloudy)] border-b border-[var(--color-border)] text-xs font-semibold text-[var(--color-muted)]">
                      <th className="py-3.5 px-4">{t.admin.colCustomer}</th>
                      <th className="py-3.5 px-4">{t.admin.colContact}</th>
                      <th className="py-3.5 px-4">{t.admin.colVehicle}</th>
                      <th className="py-3.5 px-4">{t.admin.colMessage}</th>
                      <th className="py-3.5 px-4 text-right">{t.admin.colDate}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)] text-sm align-top">
                    {inquiries.map((inq) => {
                      const carLabel = inq.cars
                        ? `${inq.cars.year} ${inq.cars.make} ${inq.cars.model}`
                        : 'General / Removed Listing';

                      return (
                        <tr
                          key={inq.id}
                          className="hover:bg-[var(--color-cloudy)]/60 transition-colors"
                        >
                          <td className="py-3.5 px-4 font-semibold text-[var(--color-ink)] whitespace-nowrap">
                            {inq.name}
                          </td>
                          <td className="py-3.5 px-4 space-y-1 whitespace-nowrap">
                            <a
                              href={`tel:${inq.phone}`}
                              className="block text-xs font-medium text-[var(--color-ink)] hover:underline tabular-nums"
                            >
                              {inq.phone}
                            </a>
                            <a
                              href={`mailto:${inq.email}`}
                              className="block text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:underline"
                            >
                              {inq.email}
                            </a>
                          </td>
                          <td className="py-3.5 px-4 text-xs font-medium text-[var(--color-ink)] whitespace-nowrap">
                            {carLabel}
                          </td>
                          <td className="py-3.5 px-4 text-xs sm:text-sm text-[var(--color-ink-secondary)] max-w-md leading-relaxed">
                            {inq.message}
                          </td>
                          <td className="py-3.5 px-4 text-right text-xs text-[var(--color-muted)] tabular-nums whitespace-nowrap">
                            {formatDate(inq.created_at)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      <CarFormModal
        isOpen={formOpen}
        editingCar={editingCar}
        onClose={() => setFormOpen(false)}
        onSave={handleSaveCar}
      />

      <DeleteConfirmModal
        car={carToDelete}
        deleting={deleting}
        onCancel={() => setCarToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
