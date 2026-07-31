import React, { useState, useEffect } from 'react';
import { InventoryItem, StockMovement, PurchaseOrder, PageView } from '../types';
import { INITIAL_INVENTORY_ITEMS, INITIAL_STOCK_MOVEMENTS, INITIAL_PURCHASE_ORDERS } from '../data/inventoryData';
import {
  Boxes,
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  Plus,
  Minus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  FileSpreadsheet,
  Send,
  Building2,
  PackageCheck,
  PackageX,
  History,
  Mail,
  X,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface InventoryViewProps {
  setActiveView: (view: PageView) => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({ setActiveView }) => {
  const [items, setItems] = useState<InventoryItem[]>(INITIAL_INVENTORY_ITEMS);
  const [movements, setMovements] = useState<StockMovement[]>(INITIAL_STOCK_MOVEMENTS);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(INITIAL_PURCHASE_ORDERS);
  
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Low Stock' | 'Out of Stock' | 'In Stock'>('All');
  const [activeTab, setActiveTab] = useState<'stock' | 'movements' | 'orders'>('stock');

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAdjustModalOpen, setIsAdjustModalOpen] = useState(false);
  const [isPOModalOpen, setIsPOModalOpen] = useState(false);
  
  const [selectedItemForAdjust, setSelectedItemForAdjust] = useState<InventoryItem | null>(null);
  const [adjustAmount, setAdjustAmount] = useState<number>(0);
  const [adjustReason, setAdjustReason] = useState<string>('');

  // Add / Edit Item Form State
  const [itemForm, setItemForm] = useState<Partial<InventoryItem>>({
    name: '',
    category: 'Spices & Grains',
    quantity: 10,
    minReorderLevel: 5,
    targetQuantity: 30,
    unit: 'kg',
    unitCost: 1000,
    supplier: 'Local Market Supplier',
    location: 'Main Kitchen Store'
  });

  // PO Form State
  const [poForm, setPoForm] = useState({
    supplierName: 'Margalla Organic Farms, Rawalpindi',
    supplierEmail: 'supply@margallafarms.pk',
    selectedItems: [] as { itemId: string; itemName: string; quantity: number; unit: string; unitCost: number }[],
    notes: 'Standard replenishment request for high-grade restaurant stock.'
  });

  const [poSuccessMessage, setPoSuccessMessage] = useState('');

  // Fetch Inventory Data from Backend
  const fetchInventory = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/inventory');
      if (res.ok) {
        const data = await res.json();
        if (data.items) setItems(data.items);
        if (data.movements) setMovements(data.movements);
        if (data.purchaseOrders) setPurchaseOrders(data.purchaseOrders);
      }
    } catch (err) {
      console.log('Error fetching inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // Filter Items
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // KPI Calculations
  const totalValuation = items.reduce((acc, item) => acc + item.quantity * item.unitCost, 0);
  const lowStockCount = items.filter((i) => i.status === 'Low Stock').length;
  const outOfStockCount = items.filter((i) => i.status === 'Out of Stock').length;
  const activePOCount = purchaseOrders.filter((po) => po.status === 'Sent' || po.status === 'Draft').length;

  // Handle Stock Adjust Submit
  const handleAdjustSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemForAdjust || adjustAmount === 0) return;

    try {
      const res = await fetch('/api/inventory/adjust', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId: selectedItemForAdjust.id,
          changeAmount: adjustAmount,
          reason: adjustReason || 'Manual adjustment via Stock Hub',
          performedBy: 'Executive Chef Admin'
        })
      });

      if (res.ok) {
        await fetchInventory();
        setIsAdjustModalOpen(false);
        setAdjustAmount(0);
        setAdjustReason('');
        setSelectedItemForAdjust(null);
      }
    } catch (err) {
      console.log('Error adjusting stock:', err);
    }
  };

  // Handle Add Item Submit
  const handleAddItemSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/inventory/item', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemForm)
      });

      if (res.ok) {
        await fetchInventory();
        setIsAddModalOpen(false);
        setItemForm({
          name: '',
          category: 'Spices & Grains',
          quantity: 10,
          minReorderLevel: 5,
          targetQuantity: 30,
          unit: 'kg',
          unitCost: 1000,
          supplier: 'Local Market Supplier',
          location: 'Main Kitchen Store'
        });
      }
    } catch (err) {
      console.log('Error adding inventory item:', err);
    }
  };

  // Open PO Modal with Low Stock pre-selected
  const openReorderAllLowStock = () => {
    const lowItems = items.filter((i) => i.status === 'Low Stock' || i.status === 'Out of Stock');
    const poItems = lowItems.map((it) => ({
      itemId: it.id,
      itemName: it.name,
      quantity: Math.max(10, it.targetQuantity - it.quantity),
      unit: it.unit,
      unitCost: it.unitCost
    }));

    setPoForm({
      supplierName: lowItems[0]?.supplier || 'Margalla Organic Farms, Rawalpindi',
      supplierEmail: 'orders@supplier.pk',
      selectedItems: poItems.length > 0 ? poItems : [
        { itemId: items[0]?.id || 'inv-001', itemName: items[0]?.name || 'Mutton', quantity: 20, unit: 'kg', unitCost: 2400 }
      ],
      notes: 'Urgent restocking order for low stock ingredients.'
    });

    setIsPOModalOpen(true);
  };

  // Submit PO
  const handlePOSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/inventory/purchase-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(poForm)
      });

      if (res.ok) {
        const result = await res.json();
        setPoSuccessMessage(`Purchase Order #${result.purchaseOrder?.poNumber} successfully issued and emailed to manager jhonharper57@gmail.com!`);
        await fetchInventory();
        setTimeout(() => {
          setIsPOModalOpen(false);
          setPoSuccessMessage('');
        }, 2000);
      }
    } catch (err) {
      console.log('Error generating PO:', err);
    }
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#b48c36]/10 border border-[#b48c36]/30 text-[#b48c36] rounded-full text-xs font-semibold uppercase tracking-wider">
            <Boxes className="w-4 h-4" />
            <span>NK Foods Kitchen Operations</span>
          </div>

          <h1 className="font-serif-playfair text-3xl sm:text-5xl font-bold text-slate-900">
            Executive Stock & <span className="gold-gradient-text italic font-serif-cormorant">Inventory System</span>
          </h1>

          <p className="text-xs sm:text-sm font-sans-montserrat text-slate-600 max-w-2xl leading-relaxed">
            Real-time raw ingredient tracking, automated food order stock deduction, low stock alert emails to <strong className="text-[#b48c36]">jhonharper57@gmail.com</strong>, and supplier purchase orders.
          </p>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={fetchInventory}
            className="px-3.5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold rounded-md transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#b48c36]' : 'text-slate-500'}`} />
            <span>Sync Stock</span>
          </button>

          <button
            onClick={openReorderAllLowStock}
            className="px-4 py-2.5 bg-white border border-[#b48c36]/40 hover:border-[#b48c36] text-[#b48c36] text-xs font-semibold rounded-md transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Generate Purchase Order</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 bg-[#b48c36] hover:bg-[#9a7428] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors flex items-center gap-2 cursor-pointer shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Item</span>
          </button>
        </div>
      </div>

      {/* KPI METRICS OVERVIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Stock Valuation */}
        <div className="p-5 bg-white border border-slate-200 rounded-lg shadow-sm space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Total Inventory Value</span>
            <DollarSign className="w-4 h-4 text-[#b48c36]" />
          </div>
          <div className="font-serif-playfair text-2xl sm:text-3xl font-bold text-slate-900">
            Rs. {totalValuation.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-500">Across {items.length} active kitchen SKUs</p>
        </div>

        {/* Low Stock Warning Counter */}
        <div className={`p-5 bg-white border rounded-lg shadow-sm space-y-2 relative overflow-hidden ${
          lowStockCount > 0 ? 'border-amber-400 bg-amber-50/20' : 'border-slate-200'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Low Stock Items</span>
            <AlertTriangle className={`w-4 h-4 ${lowStockCount > 0 ? 'text-amber-500' : 'text-emerald-500'}`} />
          </div>
          <div className="font-serif-playfair text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2">
            <span>{lowStockCount}</span>
            {lowStockCount > 0 && (
              <span className="text-xs font-sans-montserrat text-amber-700 font-semibold px-2 py-0.5 bg-amber-100 border border-amber-200 rounded-full">
                Reorder Triggered
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-500">Email alerts sent to manager inbox</p>
        </div>

        {/* Out of Stock Counter */}
        <div className="p-5 bg-white border border-slate-200 rounded-lg shadow-sm space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Out of Stock Items</span>
            <PackageX className="w-4 h-4 text-red-500" />
          </div>
          <div className="font-serif-playfair text-2xl sm:text-3xl font-bold text-slate-900">
            {outOfStockCount}
          </div>
          <p className="text-[11px] text-slate-500">Critical replacement needed</p>
        </div>

        {/* Active Purchase Orders */}
        <div className="p-5 bg-white border border-slate-200 rounded-lg shadow-sm space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Active Purchase Orders</span>
            <Building2 className="w-4 h-4 text-[#b48c36]" />
          </div>
          <div className="font-serif-playfair text-2xl sm:text-3xl font-bold text-slate-900">
            {activePOCount}
          </div>
          <p className="text-[11px] text-slate-500">Issued to supplier partners</p>
        </div>

      </div>

      {/* CRITICAL LOW STOCK ALERT BANNER */}
      {lowStockCount > 0 && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-sans-montserrat shadow-sm">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <p className="font-bold text-amber-900 text-sm">
                Attention: {lowStockCount} raw ingredient(s) dropped below minimum reorder thresholds!
              </p>
              <p className="text-amber-800 text-[11px] mt-0.5">
                Items flagged: <strong className="text-amber-950">{items.filter(i => i.status === 'Low Stock').map(i => i.name).join(', ')}</strong>. Automatic notification dispatched to manager <span className="underline font-mono">jhonharper57@gmail.com</span>.
              </p>
            </div>
          </div>

          <button
            onClick={openReorderAllLowStock}
            className="px-4 py-2 bg-amber-600 text-white font-bold text-xs rounded-md hover:bg-amber-700 transition-colors shrink-0 uppercase tracking-wider cursor-pointer shadow-sm"
          >
            Reorder Low Stock Now
          </button>
        </div>
      )}

      {/* SYSTEM NAVIGATION TABS */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'stock', label: `Stock Master Registry (${items.length})` },
            { id: 'movements', label: `Stock Movement Audit (${movements.length})` },
            { id: 'orders', label: `Supplier Purchase Orders (${purchaseOrders.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs font-sans-montserrat tracking-wider uppercase transition-all rounded-md cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#b48c36] text-white font-bold shadow-sm'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN TAB CONTENT */}

      {/* 1. STOCK MASTER REGISTRY TAB */}
      {activeTab === 'stock' && (
        <div className="space-y-6">
          
          {/* Filters Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#b48c36] absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search by ingredient name, SKU, or supplier..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#b48c36] pl-9 pr-3 py-2 text-xs text-slate-800 rounded-md focus:outline-none"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#b48c36] shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-50 border border-slate-200 focus:border-[#b48c36] px-3 py-2 text-xs text-slate-800 rounded-md focus:outline-none"
              >
                <option value="All">All Categories</option>
                <option value="Meat & Seafood">Meat & Seafood</option>
                <option value="Spices & Grains">Spices & Grains</option>
                <option value="Produce & Dairy">Produce & Dairy</option>
                <option value="Pantry & Asian Sauces">Pantry & Asian Sauces</option>
                <option value="Beverages & Cellar">Beverages & Cellar</option>
                <option value="Packaging & Supplies">Packaging & Supplies</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 border border-slate-200 rounded-md">
              {(['All', 'Low Stock', 'In Stock', 'Out of Stock'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 text-[11px] rounded-md transition-colors ${
                    statusFilter === st
                      ? 'bg-[#b48c36] text-white font-bold shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

          </div>

          {/* Stock Table */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse text-xs font-sans-montserrat">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-serif-playfair text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-bold">SKU & Item Name</th>
                  <th className="py-3.5 px-4 font-bold">Category & Location</th>
                  <th className="py-3.5 px-4 font-bold">Stock Level / Target</th>
                  <th className="py-3.5 px-4 font-bold text-right">Unit Cost (PKR)</th>
                  <th className="py-3.5 px-4 font-bold text-right">Total Value</th>
                  <th className="py-3.5 px-4 font-bold text-center">Status</th>
                  <th className="py-3.5 px-4 font-bold text-right">Stock Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredItems.map((item) => {
                  const percent = Math.min(100, Math.round((item.quantity / item.targetQuantity) * 100));
                  const itemValue = item.quantity * item.unitCost;

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      
                      {/* SKU & Name */}
                      <td className="py-3.5 px-4 space-y-1">
                        <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                          <span>{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="font-mono text-[#b48c36] bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 font-semibold">
                            {item.sku}
                          </span>
                          <span>• Supplier: {item.supplier}</span>
                        </div>
                      </td>

                      {/* Category & Location */}
                      <td className="py-3.5 px-4 space-y-1">
                        <span className="inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 rounded border border-slate-200">
                          {item.category}
                        </span>
                        <p className="text-[11px] text-slate-500">{item.location}</p>
                      </td>

                      {/* Stock Level Progress */}
                      <td className="py-3.5 px-4 space-y-1 min-w-[180px]">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-slate-900">
                            {item.quantity} {item.unit}
                          </span>
                          <span className="text-slate-500">
                            Target: {item.targetQuantity}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                          <div
                            className={`h-full transition-all duration-500 ${
                              item.status === 'Out of Stock'
                                ? 'bg-red-500'
                                : item.status === 'Low Stock'
                                ? 'bg-amber-500'
                                : 'bg-emerald-500'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </td>

                      {/* Unit Cost */}
                      <td className="py-3.5 px-4 text-right font-medium text-slate-700">
                        Rs. {item.unitCost.toLocaleString()}
                      </td>

                      {/* Total Value */}
                      <td className="py-3.5 px-4 text-right font-bold text-[#b48c36]">
                        Rs. {itemValue.toLocaleString()}
                      </td>

                      {/* Status Badge */}
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold uppercase rounded-md border ${
                            item.status === 'In Stock'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : item.status === 'Low Stock'
                              ? 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse'
                              : 'bg-red-50 text-red-700 border-red-200'
                          }`}
                        >
                          {item.status === 'In Stock' && <CheckCircle2 className="w-3 h-3" />}
                          {item.status === 'Low Stock' && <AlertTriangle className="w-3 h-3" />}
                          {item.status === 'Out of Stock' && <PackageX className="w-3 h-3" />}
                          <span>{item.status}</span>
                        </span>
                      </td>

                      {/* Stock Quick Action */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setSelectedItemForAdjust(item);
                              setAdjustAmount(1);
                              setIsAdjustModalOpen(true);
                            }}
                            className="p-1.5 bg-slate-100 hover:bg-[#b48c36] hover:text-white text-slate-700 border border-slate-200 rounded-md transition-colors cursor-pointer"
                            title="Quick Stock In (+)"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => {
                              setSelectedItemForAdjust(item);
                              setAdjustAmount(-1);
                              setIsAdjustModalOpen(true);
                            }}
                            className="p-1.5 bg-slate-100 hover:bg-red-500 hover:text-white text-red-600 border border-slate-200 rounded-md transition-colors cursor-pointer"
                            title="Quick Kitchen Usage (-)"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => {
                              setPoForm({
                                supplierName: item.supplier,
                                supplierEmail: 'orders@supplier.pk',
                                selectedItems: [
                                  {
                                    itemId: item.id,
                                    itemName: item.name,
                                    quantity: Math.max(10, item.targetQuantity - item.quantity),
                                    unit: item.unit,
                                    unitCost: item.unitCost
                                  }
                                ],
                                notes: `Individual reorder request for ${item.name}.`
                              });
                              setIsPOModalOpen(true);
                            }}
                            className="px-2.5 py-1 text-[11px] font-semibold uppercase bg-slate-100 hover:bg-[#b48c36] hover:text-white text-slate-700 border border-slate-200 rounded-md transition-colors cursor-pointer"
                          >
                            PO Reorder
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* 2. STOCK MOVEMENTS AUDIT TAB */}
      {activeTab === 'movements' && (
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-serif-playfair text-xl font-bold text-slate-900 flex items-center gap-2">
              <History className="w-5 h-5 text-[#b48c36]" />
              <span>Stock Movement Audit Logs ({movements.length})</span>
            </h3>
            <span className="text-xs text-slate-500">
              Automatically logs stock in, kitchen usage from food orders, and waste.
            </span>
          </div>

          <div className="space-y-3">
            {movements.map((m) => (
              <div
                key={m.id}
                className="p-4 bg-slate-50 border border-slate-200 rounded-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-[#b48c36]/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-md border ${
                    m.type === 'Stock In'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : m.type === 'Kitchen Usage'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    {m.type === 'Stock In' && <ArrowUpRight className="w-4 h-4" />}
                    {m.type === 'Kitchen Usage' && <ArrowDownRight className="w-4 h-4" />}
                    {m.type === 'Waste / Loss' && <AlertTriangle className="w-4 h-4" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{m.itemName}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        m.quantityChange > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {m.quantityChange > 0 ? `+${m.quantityChange}` : m.quantityChange} {m.unit}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{m.reason}</p>
                  </div>
                </div>

                <div className="text-left sm:text-right text-xs text-slate-500 space-y-0.5">
                  <p className="font-mono text-[#b48c36] font-semibold">{m.timestamp}</p>
                  <p className="text-[11px]">By: {m.performedBy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. SUPPLIER PURCHASE ORDERS TAB */}
      {activeTab === 'orders' && (
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-6 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-serif-playfair text-xl font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#b48c36]" />
              <span>Supplier Purchase Orders ({purchaseOrders.length})</span>
            </h3>

            <button
              onClick={openReorderAllLowStock}
              className="px-4 py-2 bg-[#b48c36] hover:bg-[#9a7428] text-white text-xs font-bold uppercase rounded-md transition-colors cursor-pointer shadow-sm"
            >
              + Create New PO
            </button>
          </div>

          <div className="space-y-4">
            {purchaseOrders.map((po) => (
              <div
                key={po.id}
                className="p-5 bg-slate-50 border border-slate-200 rounded-lg space-y-4 hover:border-[#b48c36]/40 transition-colors"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-[#b48c36]">{po.poNumber}</span>
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 border border-emerald-200 rounded">
                        {po.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-900 font-bold mt-0.5">Supplier: {po.supplierName}</p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-serif-playfair text-lg font-bold text-slate-900">
                      Rs. {po.totalAmount.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-slate-500">Created: {po.createdDate} • Delivery: {po.expectedDelivery}</p>
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">Order Line Items:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans-montserrat">
                    {po.items.map((it, idx) => (
                      <div key={idx} className="p-2.5 bg-white border border-slate-200 rounded-md flex justify-between">
                        <span className="text-slate-800 font-medium">{it.itemName} ({it.quantity} {it.unit})</span>
                        <span className="text-[#b48c36] font-bold">Rs. {it.totalCost.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {po.notes && (
                  <p className="text-[11px] text-slate-500 italic pt-1">Notes: {po.notes}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL 1: ADD / EDIT INVENTORY ITEM */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-lg shadow-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="font-serif-playfair text-xl font-bold text-slate-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#b48c36]" />
                <span>Add New Ingredient / Stock Item</span>
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddItemSubmit} className="space-y-4 text-xs font-sans-montserrat">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Ingredient / Item Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kashmiri Chillies & Whole Cloves"
                  value={itemForm.name || ''}
                  onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Category</label>
                  <select
                    value={itemForm.category}
                    onChange={(e: any) => setItemForm({ ...itemForm, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                  >
                    <option value="Meat & Seafood">Meat & Seafood</option>
                    <option value="Spices & Grains">Spices & Grains</option>
                    <option value="Produce & Dairy">Produce & Dairy</option>
                    <option value="Pantry & Asian Sauces">Pantry & Asian Sauces</option>
                    <option value="Beverages & Cellar">Beverages & Cellar</option>
                    <option value="Packaging & Supplies">Packaging & Supplies</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Unit of Measure</label>
                  <select
                    value={itemForm.unit}
                    onChange={(e: any) => setItemForm({ ...itemForm, unit: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                  >
                    <option value="kg">kg (Kilograms)</option>
                    <option value="liters">liters</option>
                    <option value="units">units</option>
                    <option value="packs">packs</option>
                    <option value="bottles">bottles</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Initial Qty</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={itemForm.quantity || 0}
                    onChange={(e) => setItemForm({ ...itemForm, quantity: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Min Reorder Level</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={itemForm.minReorderLevel || 0}
                    onChange={(e) => setItemForm({ ...itemForm, minReorderLevel: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Unit Cost (Rs.)</label>
                  <input
                    type="number"
                    required
                    value={itemForm.unitCost || 0}
                    onChange={(e) => setItemForm({ ...itemForm, unitCost: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Supplier Name</label>
                  <input
                    type="text"
                    value={itemForm.supplier || ''}
                    onChange={(e) => setItemForm({ ...itemForm, supplier: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Storage Location</label>
                  <input
                    type="text"
                    value={itemForm.location || ''}
                    onChange={(e) => setItemForm({ ...itemForm, location: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#b48c36] hover:bg-[#9a7428] text-white font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer shadow-md"
              >
                Save Ingredient Item
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: QUICK ADJUST STOCK */}
      {isAdjustModalOpen && selectedItemForAdjust && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-white border border-slate-200 rounded-lg shadow-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-serif-playfair text-xl font-bold text-slate-900">
                  Adjust Stock Quantity
                </h3>
                <p className="text-xs text-[#b48c36] font-mono font-semibold mt-0.5">{selectedItemForAdjust.name}</p>
              </div>
              <button onClick={() => setIsAdjustModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdjustSubmit} className="space-y-4 text-xs font-sans-montserrat">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-md flex justify-between">
                <span className="text-slate-700">Current Stock Level:</span>
                <span className="font-bold text-[#b48c36]">
                  {selectedItemForAdjust.quantity} {selectedItemForAdjust.unit}
                </span>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Quantity Adjustment (+ for restock, - for usage/loss)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={adjustAmount}
                  onChange={(e) => setAdjustAmount(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-sm text-slate-900 rounded-md focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Adjustment Reason / Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Received fresh delivery, kitchen prep usage, spoilage..."
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAdjustModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-md border border-slate-200 font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#b48c36] hover:bg-[#9a7428] text-white font-bold uppercase rounded-md cursor-pointer shadow-sm"
                >
                  Apply Stock Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: PURCHASE ORDER GENERATOR */}
      {isPOModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-lg shadow-2xl p-6 space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#b48c36]/10 border border-[#b48c36]/30 rounded-md text-[#b48c36]">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-playfair text-xl font-bold text-slate-900">
                    Generate Supplier Purchase Order
                  </h3>
                  <p className="text-xs text-slate-600">
                    PO confirmation automatically email dispatched to <strong className="text-[#b48c36]">jhonharper57@gmail.com</strong>
                  </p>
                </div>
              </div>

              <button onClick={() => setIsPOModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {poSuccessMessage ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-md space-y-2 text-xs text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="font-bold text-sm">{poSuccessMessage}</p>
              </div>
            ) : (
              <form onSubmit={handlePOSubmit} className="space-y-4 text-xs font-sans-montserrat">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Supplier Company Name *</label>
                    <input
                      type="text"
                      required
                      value={poForm.supplierName}
                      onChange={(e) => setPoForm({ ...poForm, supplierName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Supplier Order Email *</label>
                    <input
                      type="email"
                      required
                      value={poForm.supplierEmail}
                      onChange={(e) => setPoForm({ ...poForm, supplierEmail: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                    />
                  </div>
                </div>

                {/* Items Breakdown */}
                <div className="space-y-2">
                  <label className="block text-slate-700 font-bold uppercase tracking-wider">Requested Line Items:</label>
                  {poForm.selectedItems.map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-between gap-3">
                      <div className="flex-1">
                        <p className="font-bold text-slate-900">{item.itemName}</p>
                        <p className="text-[11px] text-slate-500">Unit Cost: Rs. {item.unitCost.toLocaleString()}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <span className="text-[11px] text-slate-600">Qty:</span>
                          <input
                            type="number"
                            step="0.1"
                            value={item.quantity}
                            onChange={(e) => {
                              const newQty = Number(e.target.value);
                              const updated = [...poForm.selectedItems];
                              updated[idx].quantity = newQty;
                              setPoForm({ ...poForm, selectedItems: updated });
                            }}
                            className="w-16 bg-white border border-slate-300 px-2 py-1 text-slate-900 text-center rounded-md font-bold"
                          />
                          <span className="text-[11px] text-slate-500">{item.unit}</span>
                        </div>

                        <span className="font-bold text-[#b48c36]">
                          Rs. {(item.quantity * item.unitCost).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Purchase Order Notes & Special Delivery Terms</label>
                  <textarea
                    rows={2}
                    value={poForm.notes}
                    onChange={(e) => setPoForm({ ...poForm, notes: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-[#b48c36] px-3 py-2 text-slate-900 rounded-md focus:outline-none"
                  />
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#b48c36]">
                    <Mail className="w-4 h-4" />
                    <span className="text-xs font-medium">Copy dispatches to manager inbox</span>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-slate-500">Total PO Amount:</span>
                    <p className="font-serif-playfair text-xl font-bold text-slate-900">
                      Rs. {poForm.selectedItems.reduce((acc, it) => acc + it.quantity * it.unitCost, 0).toLocaleString()}
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#b48c36] hover:bg-[#9a7428] text-white font-bold uppercase tracking-widest rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Issue Purchase Order & Email Manager</span>
                </button>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
