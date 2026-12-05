import {FormEvent, useEffect, useState} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  Receipt,
  Search,
  ShoppingBag,
} from 'lucide-react';
import {
  formatRupiah,
  ProductCategory,
  PRODUCTS,
  ShoeColorOption,
  ShoeProduct,
} from '../data/products';
import {SafeImage} from './SafeImage';

interface ProductsViewProps {
  resetKey?: number;
}

interface CustomerOrder {
  orderId: string;
  productName: string;
  productImage: string;
  colorName?: string;
  size: number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  paymentMethod: 'Transfer Bank' | 'COD (Bayar di Tempat)' | 'QRIS / E-Wallet';
  createdAt: string;
}

const ORDERS_STORAGE_KEY = 'toko_sepatu_james_orders';

const CATEGORIES: ('Semua' | ProductCategory)[] = [
  'Semua',
  'Lifestyle',
  'Retro & Klasik',
  'Running',
  'Skate & Kanvas',
];

export function ProductsView({resetKey = 0}: ProductsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | ProductCategory
  >('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ShoeProduct | null>(
    null,
  );
  const [selectedColor, setSelectedColor] = useState<ShoeColorOption | null>(
    null,
  );
  const [selectedSize, setSelectedSize] = useState<number>(41);
  const [quantity, setQuantity] = useState<number>(1);
  const [showOrderForm, setShowOrderForm] = useState<boolean>(false);
  const [showOrderHistory, setShowOrderHistory] = useState<boolean>(false);

  // Customer form state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    CustomerOrder['paymentMethod']
  >('Transfer Bank');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<CustomerOrder | null>(
    null,
  );

  const [orders, setOrders] = useState<CustomerOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    setSelectedProduct(null);
    setSelectedColor(null);
    setShowOrderForm(false);
    setConfirmedOrder(null);
    setShowOrderHistory(false);
    setFormError('');
  }, [resetKey]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Semua' || item.categoryGroup === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const handleOpenProduct = (product: ShoeProduct) => {
    setSelectedProduct(product);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[Math.floor(product.sizes.length / 2)]);
    setQuantity(1);
    setShowOrderForm(false);
    setConfirmedOrder(null);
    setFormError('');
    setShowOrderHistory(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
    setSelectedColor(null);
    setShowOrderForm(false);
    setConfirmedOrder(null);
    setShowOrderHistory(false);
    setFormError('');
  };

  const handleSubmitOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedProduct) return;

    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    const trimmedAddress = shippingAddress.trim();

    if (!trimmedName || !trimmedPhone || !trimmedAddress) {
      setFormError(
        'Mohon lengkapi Nama Lengkap, Nomor WhatsApp/HP, dan Alamat Pengiriman.',
      );
      return;
    }

    if (trimmedPhone.length < 9) {
      setFormError('Nomor WhatsApp/HP minimal terdiri dari 9 digit angka.');
      return;
    }

    const activeColor = selectedColor || selectedProduct.colors[0];
    const totalPrice = selectedProduct.priceNumeric * quantity;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newOrder: CustomerOrder = {
      orderId: `TSJ-${randomCode}`,
      productName: selectedProduct.name,
      productImage: activeColor?.image || selectedProduct.image,
      colorName: activeColor?.name,
      size: selectedSize,
      quantity,
      unitPrice: selectedProduct.priceNumeric,
      totalPrice,
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      shippingAddress: trimmedAddress,
      paymentMethod,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setConfirmedOrder(newOrder);
    setShowOrderForm(false);
    setFormError('');
  };

  // Order History View
  if (showOrderHistory) {
    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-14 page-enter">
        <div className="border-b border-neutral-200 pb-4 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950">
              PESANAN SAYA
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-neutral-500">
              Daftar pesanan sepatu yang telah dibuat
            </p>
          </div>
          <button
            type="button"
            onClick={handleBackToProducts}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-neutral-950 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-neutral-950"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Produk</span>
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white border border-neutral-200 rounded-lg p-10 text-center">
            <Receipt
              className="w-10 h-10 text-neutral-400 mx-auto mb-3"
              aria-hidden="true"
            />
            <p className="font-display text-base font-semibold text-neutral-950">
              Belum ada pesanan
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              Pilih sepatu dari daftar produk untuk melakukan pemesanan.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.orderId}
                className="bg-white border border-neutral-200 rounded-lg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-24 aspect-[4/3] rounded-md border border-neutral-200 overflow-hidden bg-neutral-50 shrink-0">
                    <SafeImage
                      src={order.productImage}
                      alt={order.productName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                      <span className="font-semibold text-neutral-950 tabular-nums">
                        #{order.orderId}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{order.createdAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{order.paymentMethod}</span>
                    </div>
                    <h2 className="mt-1 font-display text-base sm:text-lg font-bold text-neutral-950">
                      {order.productName}
                    </h2>
                    <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 tabular-nums">
                      {order.colorName ? `Warna ${order.colorName} · ` : ''}
                      Ukuran EU {order.size} · {order.quantity} pasang · Pemesan:{' '}
                      {order.customerName}
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      Alamat: {order.shippingAddress}
                    </p>
                  </div>
                </div>

                <div className="sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-neutral-100">
                  <p className="text-xs text-neutral-500">Total Pembayaran</p>
                  <p className="font-display text-lg font-bold text-neutral-950 tabular-nums">
                    {formatRupiah(order.totalPrice)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-neutral-700">
                    Pesanan Diterima · Diproses
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }

  // Product Detail & Customer Ordering View
  if (selectedProduct) {
    const activeColor = selectedColor || selectedProduct.colors[0];
    const hasMultipleColors = selectedProduct.colors.length > 1;
    const subtotal = selectedProduct.priceNumeric * quantity;

    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-14 page-enter">
        <div className="border-b border-neutral-200 pb-4 mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950">
            DETAIL &amp; PEMESANAN
          </h1>
          <button
            type="button"
            onClick={handleBackToProducts}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-neutral-950 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-neutral-950"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Produk</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Photo */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full rounded-lg border border-neutral-200 overflow-hidden bg-neutral-50">
              <SafeImage
                src={activeColor.image}
                alt={`${selectedProduct.name} - ${activeColor.name}`}
                fallbackLabel={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 bg-white border border-neutral-200 rounded-lg p-5">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Spesifikasi Material
              </h3>
              <p className="mt-1.5 text-sm text-neutral-800">
                {selectedProduct.material}
              </p>
            </div>
          </div>

          {/* Right: Purchase & Customer Order Module */}
          <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-lg p-6 sm:p-8">
            <p className="text-xs font-medium text-neutral-500">
              {selectedProduct.category}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
              {selectedProduct.name}
            </h2>
            <p className="mt-2 font-display text-xl sm:text-2xl font-bold text-neutral-950 tabular-nums">
              {selectedProduct.price}
            </p>

            <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
              {selectedProduct.shortDescription}
            </p>

            {/* Confirmed Order Receipt */}
            {confirmedOrder ? (
              <div className="mt-6 pt-6 border-t border-neutral-200">
                <div className="bg-[#f9fafb] border border-neutral-200 rounded-lg p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-neutral-950 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-neutral-950">
                        Pesanan Berhasil Dibuat
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-neutral-600">
                        Kode Pesanan:{' '}
                        <span className="font-semibold text-neutral-950 tabular-nums">
                          #{confirmedOrder.orderId}
                        </span>{' '}
                        · Status: Sedang Diproses
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 pt-4 border-t border-neutral-200 space-y-2.5 text-xs sm:text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Produk</dt>
                      <dd className="font-medium text-neutral-950 text-right">
                        {confirmedOrder.productName} (EU {confirmedOrder.size})
                      </dd>
                    </div>
                    {confirmedOrder.colorName && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-neutral-500">Warna</dt>
                        <dd className="font-medium text-neutral-950 text-right">
                          {confirmedOrder.colorName}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Jumlah</dt>
                      <dd className="font-medium text-neutral-950 tabular-nums">
                        {confirmedOrder.quantity} pasang
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Pemesan</dt>
                      <dd className="font-medium text-neutral-950 text-right">
                        {confirmedOrder.customerName} (
                        {confirmedOrder.customerPhone})
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Alamat</dt>
                      <dd className="font-medium text-neutral-950 text-right max-w-xs">
                        {confirmedOrder.shippingAddress}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-neutral-500">Pembayaran</dt>
                      <dd className="font-medium text-neutral-950">
                        {confirmedOrder.paymentMethod}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 pt-2 border-t border-neutral-200 text-base">
                      <dt className="font-semibold text-neutral-950">
                        Total Bayar
                      </dt>
                      <dd className="font-display font-bold text-neutral-950 tabular-nums">
                        {formatRupiah(confirmedOrder.totalPrice)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setShowOrderHistory(true)}
                    className="flex-1 py-3 px-5 bg-neutral-950 text-white font-display text-sm font-semibold rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Lihat Daftar Pesanan
                  </button>
                  <button
                    type="button"
                    onClick={handleBackToProducts}
                    className="py-3 px-5 bg-white text-neutral-950 border border-neutral-300 font-display text-sm font-semibold rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Kembali ke Produk
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Color Selection (Shown only when shoe has > 1 color) */}
                {hasMultipleColors && (
                  <div className="mt-6 pt-6 border-t border-neutral-200">
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <span className="text-sm font-semibold text-neutral-950">
                        Pilih Warna
                      </span>
                      <span className="text-xs text-neutral-500">
                        Terpilih: {activeColor.name}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {selectedProduct.colors.map((colorOption) => {
                        const isChosen = activeColor.name === colorOption.name;
                        return (
                          <button
                            key={colorOption.name}
                            type="button"
                            onClick={() => setSelectedColor(colorOption)}
                            className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-neutral-950 ${
                              isChosen
                                ? 'bg-neutral-950 text-white border-neutral-950'
                                : 'bg-white text-neutral-800 border-neutral-300 hover:border-neutral-950'
                            }`}
                          >
                            <span
                              className={`w-3.5 h-3.5 rounded-full border shrink-0 ${
                                isChosen
                                  ? 'border-white/60'
                                  : 'border-neutral-300'
                              }`}
                              style={{backgroundColor: colorOption.hex}}
                              aria-hidden="true"
                            />
                            <span>{colorOption.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Size Selection */}
                <div className="mt-6 pt-6 border-t border-neutral-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-neutral-950">
                      Pilih Ukuran (EU)
                    </span>
                    <span className="text-xs text-neutral-500 tabular-nums">
                      Terpilih: EU {selectedSize}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => {
                      const isChosen = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`min-w-[46px] h-11 px-3 text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-neutral-950 ${
                            isChosen
                              ? 'bg-neutral-950 text-white border-neutral-950'
                              : 'bg-white text-neutral-800 border-neutral-300 hover:border-neutral-950'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity & Subtotal */}
                <div className="mt-6 pt-6 border-t border-neutral-200 flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-sm font-semibold text-neutral-950">
                      Jumlah
                    </span>
                    <span className="text-xs text-neutral-500 tabular-nums">
                      Subtotal: {formatRupiah(subtotal)}
                    </span>
                  </div>

                  <div className="inline-flex items-center border border-neutral-300 rounded-lg bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Kurangi jumlah"
                      className="w-10 h-10 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 rounded-l-lg transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold text-neutral-950 tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="Tambah jumlah"
                      className="w-10 h-10 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 rounded-r-lg transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Order Form or Trigger Button */}
                {!showOrderForm ? (
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => setShowOrderForm(true)}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-neutral-950 text-white font-display text-sm font-semibold rounded-lg hover:bg-neutral-800 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                    >
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Pesan Sekarang</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleBackToProducts}
                      className="py-3.5 px-6 bg-white text-neutral-950 border border-neutral-300 font-display text-sm font-semibold rounded-lg hover:bg-neutral-100 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-neutral-950"
                    >
                      Kembali ke Produk
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmitOrder}
                    noValidate
                    className="mt-6 pt-6 border-t border-neutral-200 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-bold text-neutral-950">
                        Formulir Pemesanan Customer
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setShowOrderForm(false);
                          setFormError('');
                        }}
                        className="text-xs font-medium text-neutral-500 hover:text-neutral-950 cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor="order-name"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Nama Lengkap Customer
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Nomor WhatsApp / HP
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => {
                          setCustomerPhone(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="Contoh: 081234567890"
                        className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-address"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Alamat Pengiriman Lengkap
                      </label>
                      <textarea
                        id="order-address"
                        rows={2}
                        value={shippingAddress}
                        onChange={(e) => {
                          setShippingAddress(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="Jalan, Nomor Rumah, Kecamatan, Kota, Kode Pos"
                        className="w-full px-3.5 py-2.5 text-sm text-neutral-950 border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-neutral-700 mb-2">
                        Metode Pembayaran
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {(
                          [
                            'Transfer Bank',
                            'COD (Bayar di Tempat)',
                            'QRIS / E-Wallet',
                          ] as const
                        ).map((method) => {
                          const active = paymentMethod === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPaymentMethod(method)}
                              className={`px-3 py-2.5 text-xs font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                                active
                                  ? 'bg-neutral-950 text-white border-neutral-950'
                                  : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-950'
                              }`}
                            >
                              {method}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg"
                      >
                        <AlertCircle
                          className="w-4 h-4 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 px-6 bg-neutral-950 text-white font-display text-sm font-semibold rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
                      >
                        Konfirmasi Pesanan · {formatRupiah(subtotal)}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Catalog Grid View (12 Shoes)
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-14 page-enter">
      <div className="border-b border-neutral-200 pb-4 mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950">
            DAFTAR PRODUK
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-neutral-500 tabular-nums">
            Menampilkan {filteredProducts.length} dari {PRODUCTS.length} koleksi
            sepatu pilihan
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowOrderHistory(true)}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-neutral-950 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-neutral-950"
        >
          <Receipt className="w-4 h-4" aria-hidden="true" />
          <span className="tabular-nums">Pesanan Saya ({orders.length})</span>
        </button>
      </div>

      {/* Category Filter & Search Bar */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-100 rounded-lg w-fit max-w-full">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white text-neutral-950 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search
            className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari sepatu..."
            aria-label="Cari nama sepatu"
            className="w-full pl-10 pr-4 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded-lg p-10 text-center">
          <p className="font-display text-base font-semibold text-neutral-950">
            Sepatu tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-neutral-500">
            Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => {
            const hasMultiColor = product.colors.length > 1;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => handleOpenProduct(product)}
                className="group bg-white border border-neutral-200 rounded-lg overflow-hidden text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-400 hover:shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
              >
                <div className="aspect-[4/3] w-full bg-neutral-50 border-b border-neutral-100 overflow-hidden">
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fallbackLabel={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-neutral-500">
                      {product.category}
                    </p>
                    {hasMultiColor && (
                      <div
                        className="flex items-center gap-1.5"
                        title={`${product.colors.length} pilihan warna`}
                      >
                        <span className="flex items-center gap-1">
                          {product.colors.map((c) => (
                            <span
                              key={c.name}
                              className="w-2.5 h-2.5 rounded-full border border-neutral-300"
                              style={{backgroundColor: c.hex}}
                              aria-hidden="true"
                            />
                          ))}
                        </span>
                        <span className="text-[11px] text-neutral-500 tabular-nums">
                          {product.colors.length} Warna
                        </span>
                      </div>
                    )}
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-semibold text-neutral-950">
                    {product.name}
                  </h2>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <p className="font-display text-base font-bold text-neutral-950 tabular-nums">
                      {product.price}
                    </p>
                    <span className="text-xs font-medium text-neutral-500 group-hover:text-neutral-950 transition-colors">
                      {hasMultiColor
                        ? 'Pilih Warna & Ukuran →'
                        : 'Pilih Ukuran →'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
