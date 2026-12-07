import {ArrowLeft, ArrowRight, ArrowUp, Plus, Trash2, Upload, X} from 'lucide-react';
import {type ChangeEvent, type FormEvent, useEffect, useState} from 'react';
import {uploadCarImages} from '../../lib/supabase';
import {
  type Car,
  type CarInput,
  type CarStatus,
  CONDITIONS,
  FUEL_TYPES,
  isSafeImageUrl,
  TRANSMISSIONS,
} from '../../types/database';
import {CarImage} from '../CarImage';

interface CarFormModalProps {
  isOpen: boolean;
  editingCar: Car | null;
  onClose: () => void;
  onSave: (input: CarInput, existingId?: string) => Promise<void>;
}

export function CarFormModal({isOpen, editingCar, onClose, onSave}: CarFormModalProps) {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [price, setPrice] = useState('');
  const [mileage, setMileage] = useState('');
  const [fuelType, setFuelType] = useState<string>(FUEL_TYPES[0]);
  const [transmission, setTransmission] = useState<string>(TRANSMISSIONS[0]);
  const [color, setColor] = useState('');
  const [condition, setCondition] = useState<string>(CONDITIONS[1]);
  const [status, setStatus] = useState<CarStatus>('available');
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState('');

  const [uploadingImages, setUploadingImages] = useState(false);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);

    if (editingCar) {
      setMake(editingCar.make);
      setModel(editingCar.model);
      setYear(String(editingCar.year));
      setPrice(String(editingCar.price));
      setMileage(String(editingCar.mileage));
      setFuelType(editingCar.fuel_type || FUEL_TYPES[0]);
      setTransmission(editingCar.transmission || TRANSMISSIONS[0]);
      setColor(editingCar.color);
      setCondition(editingCar.condition || CONDITIONS[1]);
      setStatus(editingCar.status);
      setDescription(editingCar.description);
      setFeaturesText(editingCar.features.join('\n'));
      setImages(editingCar.images);
    } else {
      setMake('');
      setModel('');
      setYear(String(new Date().getFullYear()));
      setPrice('');
      setMileage('0');
      setFuelType(FUEL_TYPES[0]);
      setTransmission(TRANSMISSIONS[0]);
      setColor('');
      setCondition(CONDITIONS[1]);
      setStatus('available');
      setDescription('');
      setFeaturesText('');
      setImages([]);
    }
    setImageUrlInput('');
  }, [isOpen, editingCar]);

  if (!isOpen) return null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList);
    e.target.value = '';
    setError(null);
    setUploadingImages(true);
    setUploadingCount(files.length);

    try {
      const urls = await uploadCarImages(files);
      setImages((prev) => [...prev, ...urls]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to upload image(s).');
    } finally {
      setUploadingImages(false);
      setUploadingCount(0);
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    if (!isSafeImageUrl(trimmed)) {
      setError('Enter a valid http(s) or local asset image URL.');
      return;
    }
    setError(null);
    setImages((prev) => [...prev, trimmed]);
    setImageUrlInput('');
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const makePrimaryImage = (index: number) => {
    if (index === 0) return;
    setImages((prev) => {
      const copy = [...prev];
      const [selected] = copy.splice(index, 1);
      return [selected, ...copy];
    });
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= images.length) return;
    setImages((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, item);
      return copy;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedYear = Number(year);
    const parsedPrice = Number(price);
    const parsedMileage = Number(mileage);

    if (!make.trim() || !model.trim()) {
      setError('Make and model are required.');
      return;
    }
    if (!Number.isFinite(parsedYear) || parsedYear < 1950 || parsedYear > 2100) {
      setError('Enter a valid vehicle year.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError('Enter a valid price in ETB.');
      return;
    }
    if (!Number.isFinite(parsedMileage) || parsedMileage < 0) {
      setError('Enter a valid mileage (0 or greater).');
      return;
    }

    const features = featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      await onSave(
        {
          make: make.trim(),
          model: model.trim(),
          year: parsedYear,
          price: parsedPrice,
          mileage: parsedMileage,
          fuel_type: fuelType,
          transmission,
          color: color.trim(),
          condition,
          description: description.trim(),
          features,
          images,
          status,
        },
        editingCar?.id,
      );
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to save vehicle.');
    } finally {
      setSaving(false);
    }
  };

  const featureCount = featuresText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean).length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-form-modal-title"
    >
      <div className="w-full max-w-3xl bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl shadow-xl my-8 overflow-hidden">
        <div className="px-6 py-4 bg-[var(--color-cloudy)] border-b border-[var(--color-border)] flex items-center justify-between">
          <h2 id="car-form-modal-title" className="text-lg font-bold text-[var(--color-ink)]">
            {editingCar ? `Edit ${editingCar.year} ${editingCar.make} ${editingCar.model}` : 'Add New Vehicle'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border)]/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[var(--color-amber-tint)] border border-[var(--color-amber)]/40 text-xs text-[var(--color-amber-text)] font-medium"
            >
              {error}
            </div>
          )}

          {/* Multiple Image Upload */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label className="block text-xs font-semibold text-[var(--color-ink)]">
                Vehicle Photos — Upload Multiple Pictures
              </label>
              <span className="text-xs font-medium text-[var(--color-muted)] tabular-nums">
                {images.length} {images.length === 1 ? 'photo' : 'photos'} attached
              </span>
            </div>

            <label className="flex flex-col items-center justify-center w-full border-2 border-dashed border-[var(--color-sky-deep)] bg-[var(--color-cloudy)] hover:bg-[var(--color-sky-tint)] rounded-xl py-5 px-4 cursor-pointer transition-colors">
              <Upload className="w-5 h-5 text-[var(--color-ink)] mb-1.5" aria-hidden="true" />
              <span className="text-sm font-semibold text-[var(--color-ink)]">
                {uploadingImages
                  ? `Uploading ${uploadingCount} ${uploadingCount === 1 ? 'photo' : 'photos'}...`
                  : images.length > 0
                    ? 'Add More Photos (Select Multiple Files)'
                    : 'Click to Upload Multiple Photos'}
              </span>
              <span className="text-xs text-[var(--color-muted)] mt-0.5 text-center">
                Select multiple JPEG, PNG, WebP, or AVIF photos at once or add more in batches (max 10 MB each)
              </span>
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/avif"
                disabled={uploadingImages}
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            {/* Optional direct photo URL input */}
            <div className="mt-2.5 flex items-center gap-2">
              <input
                type="url"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddImageUrl();
                  }
                }}
                placeholder="Or paste an image URL (https://...) and click Add"
                className="flex-1 h-9 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-xs text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-sky-deep)]"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="btn-pop inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-cloudy)] hover:bg-[var(--color-sky-tint)] text-xs font-semibold text-[var(--color-ink)] whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add URL</span>
              </button>
            </div>

            {images.length > 0 && (
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {images.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="relative group rounded-lg overflow-hidden border border-[var(--color-border)] bg-[var(--color-cloudy)]"
                  >
                    <div className="relative aspect-[4/3]">
                      <CarImage src={url} alt={`Uploaded vehicle ${idx + 1}`} />
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-semibold tabular-nums">
                        {idx + 1}
                      </span>
                    </div>
                    <div className="p-1.5 bg-[var(--color-surface)] border-t border-[var(--color-border)] flex items-center justify-between gap-1 text-[11px]">
                      {idx === 0 ? (
                        <span className="font-semibold text-[var(--color-amber-text)]">Main Photo</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => makePrimaryImage(idx)}
                          className="inline-flex items-center gap-0.5 font-medium text-[var(--color-ink)] hover:underline"
                        >
                          <ArrowUp className="w-3 h-3" aria-hidden="true" />
                          <span>Main</span>
                        </button>
                      )}
                      <div className="flex items-center gap-0.5">
                        {idx > 0 && (
                          <button
                            type="button"
                            onClick={() => moveImage(idx, -1)}
                            aria-label={`Move photo ${idx + 1} left`}
                            className="text-[var(--color-muted)] hover:text-[var(--color-ink)] p-0.5"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {idx < images.length - 1 && (
                          <button
                            type="button"
                            onClick={() => moveImage(idx, 1)}
                            aria-label={`Move photo ${idx + 1} right`}
                            className="text-[var(--color-muted)] hover:text-[var(--color-ink)] p-0.5"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          aria-label={`Remove photo ${idx + 1}`}
                          className="text-[var(--color-muted)] hover:text-[var(--color-amber-text)] p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Core Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="car-make"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Make *
              </label>
              <input
                id="car-make"
                type="text"
                required
                value={make}
                onChange={(e) => setMake(e.target.value)}
                placeholder="e.g. Toyota"
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
              />
            </div>

            <div>
              <label
                htmlFor="car-model"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Model *
              </label>
              <input
                id="car-model"
                type="text"
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. Corolla Cross"
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
              />
            </div>

            <div>
              <label
                htmlFor="car-year"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Year *
              </label>
              <input
                id="car-year"
                type="number"
                required
                min="1960"
                max="2035"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-ink)] tabular-nums focus:outline-none focus:border-[var(--color-sky-deep)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="car-price"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Price (ETB) *
              </label>
              <input
                id="car-price"
                type="number"
                required
                min="1"
                step="1000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="2500000"
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-ink)] tabular-nums focus:outline-none focus:border-[var(--color-sky-deep)]"
              />
            </div>

            <div>
              <label
                htmlFor="car-mileage"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Mileage (km) *
              </label>
              <input
                id="car-mileage"
                type="number"
                required
                min="0"
                value={mileage}
                onChange={(e) => setMileage(e.target.value)}
                placeholder="24000"
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-ink)] tabular-nums focus:outline-none focus:border-[var(--color-sky-deep)]"
              />
            </div>

            <div>
              <label
                htmlFor="car-color"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Color
              </label>
              <input
                id="car-color"
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="e.g. Pearl White"
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="car-fuel"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Fuel Type
              </label>
              <select
                id="car-fuel"
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
              >
                {FUEL_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="car-transmission"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Transmission
              </label>
              <select
                id="car-transmission"
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
              >
                {TRANSMISSIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="car-condition"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Condition
              </label>
              <select
                id="car-condition"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
              >
                {CONDITIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="car-status"
                className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
              >
                Status
              </label>
              <select
                id="car-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as CarStatus)}
                className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
              >
                <option value="available">Available</option>
                <option value="sold">Sold</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="car-description"
              className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
            >
              Description
            </label>
            <textarea
              id="car-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the vehicle history, import origin, customs status, and mechanical condition..."
              className="w-full p-3 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-ink)] leading-relaxed focus:outline-none focus:border-[var(--color-sky-deep)]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="car-features"
                className="block text-xs font-semibold text-[var(--color-ink)]"
              >
                Features (one per line)
              </label>
              <span className="text-xs text-[var(--color-muted)] tabular-nums">
                {featureCount} {featureCount === 1 ? 'feature' : 'features'}
              </span>
            </div>
            <textarea
              id="car-features"
              rows={4}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              placeholder={'Leather interior\nBackup camera\nPush-button start\nApple CarPlay & Android Auto'}
              className="w-full p-3 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-ink)] leading-relaxed focus:outline-none focus:border-[var(--color-sky-deep)]"
            />
          </div>

          <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="btn-pop px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-cloudy)] text-sm font-semibold text-[var(--color-ink)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploadingImages}
              className="btn-pop px-6 py-2.5 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] disabled:opacity-60 text-[var(--color-ink)] text-sm font-bold"
            >
              {saving ? 'Saving...' : editingCar ? 'Save Changes' : 'Add Vehicle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
