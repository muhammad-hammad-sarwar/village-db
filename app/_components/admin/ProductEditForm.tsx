"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, ImageIcon, Plus, Trash2, X } from "lucide-react";
import Toggle from "@/app/_components/admin/Toggle";
import { adminCategories, type AdminProduct } from "@/lib/adminProducts";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ["image/png", "image/jpeg"];

type Img = { id: string; swatch?: string; src?: string };
type Errors = { name?: string; category?: string; price?: string; image?: string };

const inputCls =
  "mt-2 w-full rounded-control border border-line bg-white px-4 py-3 text-[13px] text-ink outline-none transition placeholder:text-muted/60 focus:border-forest focus:ring-2 focus:ring-forest/10";

function Card({
  title,
  children,
  tone = "default",
}: {
  title: string;
  children: ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <section
      className={`rounded-card border bg-white p-6 shadow-card ${
        tone === "danger" ? "border-maroon/20" : "border-line"
      }`}
    >
      <h2
        className={`border-b pb-4 font-slab text-base font-semibold ${
          tone === "danger"
            ? "border-maroon/15 text-maroon"
            : "border-line text-forest-deep"
        }`}
      >
        {title}
      </h2>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function Label({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="text-[13px] font-medium text-ink">
      {children}
      {required && <span className="ml-1 text-maroon">*</span>}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-maroon">
      {message}
    </p>
  );
}

export default function ProductEditForm({ product }: { product: AdminProduct }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const [name, setName] = useState(product.name);
  const [description, setDescription] = useState(product.description);
  const [category, setCategory] = useState(product.category);
  const [brand, setBrand] = useState(product.brand);
  const [price, setPrice] = useState(product.price.toFixed(2));
  const [unit, setUnit] = useState(product.unit);
  const [available, setAvailable] = useState(product.availability === "Available");
  const [note, setNote] = useState(product.note);
  const [featured, setFeatured] = useState(product.featured);
  const [visible, setVisible] = useState(product.visible);
  const [images, setImages] = useState<Img[]>(
    product.images.map((swatch, i) => ({ id: `seed-${i}`, swatch })),
  );
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Free preview URLs when leaving the page
  const imagesRef = useRef(images);
  useEffect(() => {
    imagesRef.current = images;
  }, [images]);
  useEffect(
    () => () => {
      imagesRef.current.forEach((img) => img.src && URL.revokeObjectURL(img.src));
    },
    [],
  );

  function addFiles(files: FileList | null) {
    if (!files?.length) return;
    const added: Img[] = [];
    let problem = "";

    for (const file of Array.from(files)) {
      if (!ACCEPTED.includes(file.type)) {
        problem = `"${file.name}" is not a PNG or JPG image.`;
      } else if (file.size > MAX_IMAGE_BYTES) {
        problem = `"${file.name}" is larger than 5MB.`;
      } else {
        added.push({ id: crypto.randomUUID(), src: URL.createObjectURL(file) });
      }
    }

    setErrors((e) => ({ ...e, image: problem || undefined }));
    if (added.length) setImages((list) => [...list, ...added]);
    if (fileRef.current) fileRef.current.value = "";
  }

  function makePrimary(id: string) {
    setImages((list) => {
      const picked = list.find((i) => i.id === id);
      return picked ? [picked, ...list.filter((i) => i.id !== id)] : list;
    });
  }

  function removeImage(id: string) {
    setImages((list) => {
      const gone = list.find((i) => i.id === id);
      if (gone?.src) URL.revokeObjectURL(gone.src);
      return list.filter((i) => i.id !== id);
    });
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "Product name is required.";
    if (!category) next.category = "Choose a category.";
    const value = Number(price.replace(/[^0-9.]/g, ""));
    if (!price.trim() || !Number.isFinite(value) || value <= 0) {
      next.price = "Enter a price greater than 0.";
    }
    return next;
  }

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors((e) => ({ image: e.image, ...next }));
    if (Object.keys(next).length) {
      document.getElementById(`field-${Object.keys(next)[0]}`)?.focus();
      return;
    }

    // TODO: save to Supabase (update products row + upload new images)
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3500);
  }

  function handleDelete() {
    // TODO: delete the product in Supabase
    router.push("/admin/products");
  }

  return (
    <form id="product-form" onSubmit={handleSubmit} noValidate>
      {/* Heading */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-slab text-3xl font-semibold text-forest-deep">
            Edit <span className="text-maroon">{product.name}</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Update product details, pricing, and availability.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-line px-2.5 py-1 text-[11px] font-semibold text-forest-deep">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
          {visible ? "Published" : "Hidden"}
        </span>
      </div>

      {saved && (
        <p
          role="status"
          className="mt-5 flex items-center gap-2 rounded-control bg-mist px-4 py-3 text-[13px] font-medium text-forest-deep"
        >
          <Check className="size-4" aria-hidden="true" />
          Changes saved.
        </p>
      )}

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        {/* ----- Left column ----- */}
        <div className="space-y-6">
          <Card title="Basic Information">
            <div>
              <Label htmlFor="field-name" required>
                Product Name
              </Label>
              <input
                id="field-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "err-name" : undefined}
                className={inputCls}
              />
              <FieldError id="err-name" message={errors.name} />
            </div>

            <div>
              <Label htmlFor="field-description">Product Description</Label>
              <textarea
                id="field-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`${inputCls} resize-y`}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="field-category" required>
                  Category
                </Label>
                <div className="relative">
                  <select
                    id="field-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    aria-invalid={!!errors.category}
                    className={`${inputCls} cursor-pointer appearance-none pr-10`}
                  >
                    <option value="">Select a category</option>
                    {adminCategories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3.5 mt-1 size-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                </div>
                <FieldError id="err-category" message={errors.category} />
              </div>

              <div>
                <Label htmlFor="field-brand">Brand</Label>
                <input
                  id="field-brand"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            {/* Image upload */}
            <div>
              <span className="text-[13px] font-medium text-ink">Product Image</span>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  addFiles(e.dataTransfer.files);
                }}
                className={`mt-2 flex w-full cursor-pointer flex-col items-center gap-3 rounded-card border-2 border-dashed px-6 py-10 text-center transition ${
                  dragging
                    ? "border-forest bg-mist/50"
                    : "border-line bg-cream/40 hover:border-forest/40"
                }`}
              >
                <span className="grid size-10 place-items-center rounded-control bg-white text-forest-deep shadow-card">
                  <ImageIcon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-[13px] font-semibold text-forest-deep">
                  Click to upload or drag and drop
                </span>
                <span className="text-[11px] text-muted">
                  PNG, JPG up to 5MB · Recommended 1000×1000
                </span>
              </button>

              <input
                ref={fileRef}
                type="file"
                accept="image/png,image/jpeg"
                multiple
                className="sr-only"
                tabIndex={-1}
                aria-label="Upload product images"
                onChange={(e) => addFiles(e.target.files)}
              />
              <FieldError id="err-image" message={errors.image} />

              <ul className="mt-4 flex flex-wrap gap-3">
                {images.map((img, i) => (
                  <li key={img.id} className="group relative">
                    <button
                      type="button"
                      onClick={() => makePrimary(img.id)}
                      aria-label={
                        i === 0
                          ? `Image ${i + 1} (main image)`
                          : `Make image ${i + 1} the main image`
                      }
                      aria-pressed={i === 0}
                      className={`grid size-16 cursor-pointer place-items-center overflow-hidden rounded-control bg-cream transition ${
                        i === 0
                          ? "ring-2 ring-forest-deep ring-offset-2"
                          : "hover:ring-2 hover:ring-forest/30 hover:ring-offset-2"
                      }`}
                    >
                      {img.src ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={img.src} alt="" className="size-full object-cover" />
                      ) : (
                        <span
                          className={`size-6 rounded-[4px] border border-black/5 ${img.swatch}`}
                        />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImage(img.id)}
                      aria-label={`Remove image ${i + 1}`}
                      className="absolute -top-2 -right-2 grid size-5 cursor-pointer place-items-center rounded-full bg-maroon text-white opacity-0 shadow transition group-focus-within:opacity-100 group-hover:opacity-100"
                    >
                      <X className="size-3" aria-hidden="true" />
                    </button>
                  </li>
                ))}

                <li>
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    aria-label="Add another image"
                    className="grid size-16 cursor-pointer place-items-center rounded-control border-2 border-dashed border-line text-muted transition hover:border-forest/40 hover:text-forest-deep"
                  >
                    <Plus className="size-5" aria-hidden="true" />
                  </button>
                </li>
              </ul>
            </div>
          </Card>

          <Card title="Pricing & Package">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="field-price" required>
                  Selling Price
                </Label>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-4 mt-1 -translate-y-1/2 text-[13px] text-muted"
                  >
                    $
                  </span>
                  <input
                    id="field-price"
                    inputMode="decimal"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    onBlur={() => {
                      const n = Number(price.replace(/[^0-9.]/g, ""));
                      if (Number.isFinite(n) && n > 0) setPrice(n.toFixed(2));
                    }}
                    aria-invalid={!!errors.price}
                    aria-describedby={errors.price ? "err-price" : undefined}
                    className={`${inputCls} pl-8`}
                  />
                </div>
                <FieldError id="err-price" message={errors.price} />
              </div>

              <div>
                <Label htmlFor="field-unit">Unit / Package Description</Label>
                <input
                  id="field-unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </Card>
        </div>

        {/* ----- Right column ----- */}
        <div className="space-y-6">
          <Card title="Availability">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-[13px] font-medium text-ink">Product Available</p>
                <p className="mt-0.5 text-xs text-muted">
                  Customers can add this product to their cart
                </p>
              </div>
              <Toggle
                label="Product available"
                checked={available}
                onChange={setAvailable}
              />
            </div>

            <div>
              <Label htmlFor="field-note">Availability Note</Label>
              <input
                id="field-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Back in stock next week"
                className={inputCls}
              />
              <p className="mt-2 text-xs text-muted">
                Shown to customers when product is unavailable.
              </p>
            </div>
          </Card>

          <Card title="Organization">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-[13px] font-medium text-ink">Featured Product</p>
                <p className="mt-0.5 text-xs text-muted">
                  Show in Popular Picks section
                </p>
              </div>
              <Toggle label="Featured product" checked={featured} onChange={setFeatured} />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[13px] font-medium text-ink">Visible in Catalog</p>
                <p className="mt-0.5 text-xs text-muted">
                  Product appears in Shop All and category pages
                </p>
              </div>
              <Toggle label="Visible in catalog" checked={visible} onChange={setVisible} />
            </div>
          </Card>

          <Card title="Danger Zone" tone="danger">
            <p className="text-xs leading-relaxed text-muted">
              Permanently remove this product from the catalog. This action cannot
              be undone.
            </p>

            {confirmDelete ? (
              <div className="space-y-3" role="alertdialog" aria-label="Confirm delete">
                <p className="text-[13px] font-semibold text-maroon">
                  Delete “{product.name}”?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="cursor-pointer rounded-control bg-maroon px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-maroon-deep"
                  >
                    Yes, delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="cursor-pointer rounded-control border border-line bg-white px-4 py-2.5 text-[13px] font-medium text-forest-deep transition hover:bg-paper"
                  >
                    Keep product
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-control border border-maroon/40 bg-white px-4 py-2.5 text-[13px] font-semibold text-maroon transition hover:bg-maroon/5"
              >
                <Trash2 className="size-4" aria-hidden="true" />
                Delete Product
              </button>
            )}
          </Card>
        </div>
      </div>
    </form>
  );
}