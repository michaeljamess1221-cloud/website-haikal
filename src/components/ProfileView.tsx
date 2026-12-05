import {ChangeEvent, FormEvent, useEffect, useRef, useState} from 'react';
import {Camera, Check, Pencil, Plus, RotateCcw, Trash2} from 'lucide-react';
import {DEFAULT_CREATOR_PHOTO} from '../data/products';
import {SafeImage} from './SafeImage';

interface CustomField {
  id: string;
  label: string;
  value: string;
}

interface CreatorProfileData {
  name: string;
  className: string;
  major: string;
  email: string;
  phone: string;
  address: string;
  description: string;
  photoUrl: string;
  customFields: CustomField[];
}

const DEFAULT_PROFILE: CreatorProfileData = {
  name: 'MUHAMMAD HAIKAL',
  className: 'XI DKV 1',
  major: 'Desain Komunikasi Visual',
  email: 'haikal.dkv1@sekolah.sch.id',
  phone: '0812-3456-7890',
  address: 'Jakarta, Indonesia',
  description:
    'Saya adalah siswa jurusan Desain Komunikasi Visual. Saya membuat website ini untuk melatih kemampuan desain antarmuka dan pengembangan web.',
  photoUrl: DEFAULT_CREATOR_PHOTO,
  customFields: [],
};

const STORAGE_KEY = 'toko_sepatu_james_creator_profile_v2';

export function ProfileView() {
  const [profile, setProfile] = useState<CreatorProfileData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return {...DEFAULT_PROFILE, ...JSON.parse(saved)};
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_PROFILE;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<CreatorProfileData>(profile);
  const [savedNotice, setSavedNotice] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const nextUrl = reader.result as string;
        if (isEditing) {
          setDraft((prev) => ({...prev, photoUrl: nextUrl}));
        } else {
          setProfile((prev) => ({...prev, photoUrl: nextUrl}));
          setSavedNotice(true);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleStartEdit = () => {
    setDraft({
      ...profile,
      customFields: profile.customFields.map((f) => ({...f})),
    });
    setIsEditing(true);
    setSavedNotice(false);
  };

  const handleCancelEdit = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  const handleAddCustomField = () => {
    setDraft((prev) => ({
      ...prev,
      customFields: [
        ...prev.customFields,
        {id: `${Date.now()}-${Math.random()}`, label: '', value: ''},
      ],
    }));
  };

  const handleUpdateCustomField = (
    id: string,
    key: 'label' | 'value',
    val: string,
  ) => {
    setDraft((prev) => ({
      ...prev,
      customFields: prev.customFields.map((item) =>
        item.id === id ? {...item, [key]: val} : item,
      ),
    }));
  };

  const handleRemoveCustomField = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      customFields: prev.customFields.filter((item) => item.id !== id),
    }));
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const cleanedCustom = draft.customFields
      .map((f) => ({
        ...f,
        label: f.label.trim(),
        value: f.value.trim(),
      }))
      .filter((f) => f.label && f.value);

    setProfile({
      name: draft.name.trim() || DEFAULT_PROFILE.name,
      className: draft.className.trim() || DEFAULT_PROFILE.className,
      major: draft.major.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      address: draft.address.trim(),
      description: draft.description.trim() || DEFAULT_PROFILE.description,
      photoUrl: draft.photoUrl || DEFAULT_PROFILE.photoUrl,
      customFields: cleanedCustom,
    });
    setIsEditing(false);
    setSavedNotice(true);
  };

  const handleResetDefault = () => {
    setProfile(DEFAULT_PROFILE);
    setDraft(DEFAULT_PROFILE);
    setIsEditing(false);
    setSavedNotice(true);
  };

  const displayedPhoto = isEditing ? draft.photoUrl : profile.photoUrl;
  const isModified =
    JSON.stringify(profile) !== JSON.stringify(DEFAULT_PROFILE);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-16 page-enter">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Title, Short Line, Intro Text */}
        <div className="lg:col-span-5">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950">
            PROFIL PEMBUAT
          </h1>
          <div
            className="w-16 h-0.5 bg-neutral-950 mt-3 mb-6"
            aria-hidden="true"
          />
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md">
            Terima kasih telah mengunjungi toko sepatu ini. Website ini dibuat
            sebagai bagian dari pembelajaran desain dan pengembangan web.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {!isEditing && (
              <button
                type="button"
                onClick={handleStartEdit}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-950 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-neutral-950"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edit Biodata</span>
              </button>
            )}
            {isModified && (
              <button
                type="button"
                onClick={handleResetDefault}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-neutral-600 hover:text-neutral-950 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-neutral-950 rounded-lg"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Default</span>
              </button>
            )}
          </div>

          {savedNotice && !isEditing && (
            <div
              role="status"
              className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm text-neutral-700"
            >
              <Check className="w-4 h-4 text-neutral-950" aria-hidden="true" />
              <span>Biodata berhasil disimpan.</span>
            </div>
          )}
        </div>

        {/* Right Column: Circular Photo, Identity, Full Editable Biodata */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative">
            <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-neutral-300 overflow-hidden bg-neutral-100">
              <SafeImage
                src={displayedPhoto}
                alt={`Foto profil ${profile.name}`}
                fallbackLabel={profile.name}
                className="w-full h-full object-cover"
              />
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
              aria-label="Ubah foto profil"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Ubah foto profil"
              className="absolute bottom-1 right-1 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-neutral-300 text-neutral-950 text-xs font-medium rounded-lg shadow-xs hover:bg-neutral-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-neutral-950"
            >
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ubah Foto</span>
            </button>
          </div>

          {!isEditing ? (
            <>
              <h2 className="mt-6 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950 text-center">
                {profile.name}
              </h2>
              <p className="mt-1 text-sm sm:text-base font-medium text-neutral-500 text-center">
                {profile.className}
              </p>

              {/* Description Box */}
              <div className="w-full max-w-xl mt-6 bg-white border border-neutral-200 rounded-lg p-6 text-center">
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {profile.description}
                </p>
              </div>

              {/* Complete Biodata Details Box */}
              <div className="w-full max-w-xl mt-4 bg-white border border-neutral-200 rounded-lg p-6">
                <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-4">
                  Detail Biodata
                </h3>
                <dl className="divide-y divide-neutral-100 text-sm">
                  {profile.major && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-neutral-500">Jurusan / Bidang</dt>
                      <dd className="font-medium text-neutral-950 sm:text-right">
                        {profile.major}
                      </dd>
                    </div>
                  )}
                  {profile.email && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-neutral-500">Email</dt>
                      <dd className="font-medium text-neutral-950 sm:text-right">
                        {profile.email}
                      </dd>
                    </div>
                  )}
                  {profile.phone && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-neutral-500">No. Telepon</dt>
                      <dd className="font-medium text-neutral-950 sm:text-right tabular-nums">
                        {profile.phone}
                      </dd>
                    </div>
                  )}
                  {profile.address && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-neutral-500">Domisili</dt>
                      <dd className="font-medium text-neutral-950 sm:text-right">
                        {profile.address}
                      </dd>
                    </div>
                  )}
                  {profile.customFields.map((field) => (
                    <div
                      key={field.id}
                      className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1"
                    >
                      <dt className="text-neutral-500">{field.label}</dt>
                      <dd className="font-medium text-neutral-950 sm:text-right">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </>
          ) : (
            <form
              onSubmit={handleSave}
              className="w-full max-w-xl mt-6 bg-white border border-neutral-200 rounded-lg p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="creator-name"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="creator-name"
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft({...draft, name: e.target.value})}
                    className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                  />
                </div>

                <div>
                  <label
                    htmlFor="creator-class"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    Kelas / Profesi
                  </label>
                  <input
                    id="creator-class"
                    type="text"
                    value={draft.className}
                    onChange={(e) =>
                      setDraft({...draft, className: e.target.value})
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="creator-major"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    Jurusan / Bidang
                  </label>
                  <input
                    id="creator-major"
                    type="text"
                    value={draft.major}
                    onChange={(e) =>
                      setDraft({...draft, major: e.target.value})
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                  />
                </div>

                <div>
                  <label
                    htmlFor="creator-email"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="creator-email"
                    type="email"
                    value={draft.email}
                    onChange={(e) =>
                      setDraft({...draft, email: e.target.value})
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="creator-phone"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    No. Telepon
                  </label>
                  <input
                    id="creator-phone"
                    type="text"
                    value={draft.phone}
                    onChange={(e) =>
                      setDraft({...draft, phone: e.target.value})
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                  />
                </div>

                <div>
                  <label
                    htmlFor="creator-address"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    Domisili / Alamat
                  </label>
                  <input
                    id="creator-address"
                    type="text"
                    value={draft.address}
                    onChange={(e) =>
                      setDraft({...draft, address: e.target.value})
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="creator-desc"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  Deskripsi Pembuat
                </label>
                <textarea
                  id="creator-desc"
                  rows={3}
                  value={draft.description}
                  onChange={(e) =>
                    setDraft({...draft, description: e.target.value})
                  }
                  className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                />
              </div>

              {/* Dynamic Custom Biodata Fields */}
              <div className="pt-2 border-t border-neutral-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-neutral-700">
                    Atribut Biodata Tambahan
                  </span>
                  <button
                    type="button"
                    onClick={handleAddCustomField}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-neutral-950 bg-neutral-100 rounded-md hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tambah Biodata</span>
                  </button>
                </div>

                {draft.customFields.length > 0 && (
                  <div className="space-y-2.5">
                    {draft.customFields.map((field) => (
                      <div key={field.id} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={field.label}
                          onChange={(e) =>
                            handleUpdateCustomField(
                              field.id,
                              'label',
                              e.target.value,
                            )
                          }
                          placeholder="Label (mis. Hobi)"
                          className="w-2/5 px-3 py-2 text-xs sm:text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950"
                        />
                        <input
                          type="text"
                          value={field.value}
                          onChange={(e) =>
                            handleUpdateCustomField(
                              field.id,
                              'value',
                              e.target.value,
                            )
                          }
                          placeholder="Isi (mis. Desain Grafis)"
                          className="flex-1 px-3 py-2 text-xs sm:text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveCustomField(field.id)}
                          aria-label="Hapus biodata"
                          className="p-2 text-neutral-500 hover:text-red-600 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-4 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-neutral-950 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Simpan Biodata
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
