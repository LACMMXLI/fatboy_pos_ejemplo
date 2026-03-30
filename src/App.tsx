import React, { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutGrid, 
  ShoppingCart, 
  UtensilsCrossed, 
  Users, 
  Calculator, 
  Truck, 
  Calendar, 
  Bell, 
  HelpCircle, 
  Settings, 
  BarChart3, 
  BadgeCheck, 
  LogOut,
  Bolt,
  Search,
  ReceiptText,
  Timer,
  Edit3,
  X,
  Save,
  CheckCircle2,
  Trash2,
  PlusCircle,
  Split,
  Printer,
  CreditCard,
  History,
  Lock,
  Terminal,
  UserPlus,
  MoreVertical,
  ShieldCheck,
  Info,
  Filter,
  ChevronRight,
  ArrowRightLeft,
  Wallet,
  ArrowUpCircle,
  ArrowDownCircle,
  Banknote,
  Coins
} from 'lucide-react';
import { cn } from './lib/utils';
import { Screen, Product, CartItem, Order, Table, Customer, Shift, CashMovement } from './types';
import { PRODUCTS, TABLES, CUSTOMERS, ORDERS } from './constants';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [cart, setCart] = useState<CartItem[]>([
    { ...PRODUCTS[0], quantity: 2, modifiers: ['Extra Pickles', 'No Onions'] },
    { ...PRODUCTS[2], quantity: 1, modifiers: ['Large Size'] },
    { ...PRODUCTS[4], quantity: 1 },
  ]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [receivedAmount, setReceivedAmount] = useState('100.00');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard': return <DashboardScreen />;
      case 'sales': return <SalesScreen cart={cart} setCart={setCart} onPay={() => setIsPaymentModalOpen(true)} />;
      case 'floor': return <FloorPlanScreen />;
      case 'kitchen': return <KitchenScreen />;
      case 'customers': return <CustomersScreen />;
      case 'orders': return <OrdersScreen />;
      case 'cashier': return <CashierScreen />;
      case 'settings': return <SettingsScreen />;
      default: return <DashboardScreen />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-surface overflow-hidden font-body">
      {/* Top Nav Bar */}
      <header className="h-14 bg-surface-container-lowest flex items-center z-50 border-b border-white/5">
        <div className="px-4 h-full flex items-center bg-surface-container-lowest border-r border-white/5">
          <h1 className="text-xl font-black text-white tracking-tighter font-headline uppercase whitespace-nowrap">
            FATBOY POS
          </h1>
        </div>
        
        <nav className="flex flex-1 h-full overflow-x-auto no-scrollbar">
          <NavButton 
            active={currentScreen === 'sales'} 
            onClick={() => setCurrentScreen('sales')}
            icon={<Calculator className="w-4 h-4" />}
            label="Ventas"
          />
          <NavButton 
            active={currentScreen === 'orders'} 
            onClick={() => setCurrentScreen('orders')}
            icon={<ReceiptText className="w-4 h-4" />}
            label="Pedidos"
          />
          <NavButton 
            active={currentScreen === 'kitchen'} 
            onClick={() => setCurrentScreen('kitchen')}
            icon={<UtensilsCrossed className="w-4 h-4" />}
            label="Cocina"
          />
          <NavButton 
            active={currentScreen === 'floor'} 
            onClick={() => setCurrentScreen('floor')}
            icon={<LayoutGrid className="w-4 h-4" />}
            label="Mesas"
          />
          <NavButton 
            active={currentScreen === 'customers'} 
            onClick={() => setCurrentScreen('customers')}
            icon={<Users className="w-4 h-4" />}
            label="Clientes"
          />
          <NavButton 
            active={currentScreen === 'cashier'} 
            onClick={() => setCurrentScreen('cashier')}
            icon={<ShoppingCart className="w-4 h-4" />}
            label="Caja"
          />
          <NavButton 
            active={false} 
            onClick={() => {}}
            icon={<Truck className="w-4 h-4" />}
            label="Entregas"
          />
          <NavButton 
            active={false} 
            onClick={() => {}}
            icon={<Calendar className="w-4 h-4" />}
            label="Reservaciones"
          />
        </nav>

        <div className="flex items-center gap-3 px-4 border-l border-white/5 h-full">
          <button className="text-outline hover:text-primary transition-colors">
            <Bell className="w-4 h-4" />
          </button>
          <button className="text-outline hover:text-primary transition-colors">
            <HelpCircle className="w-4 h-4" />
          </button>
          <div className="w-7 h-7 bg-surface-container-highest flex items-center justify-center border border-outline-variant/20 overflow-hidden">
            <img 
              src="https://picsum.photos/seed/manager/100/100" 
              alt="User" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full w-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Nav Bar */}
      <footer className="h-14 bg-surface-container-lowest flex justify-around items-stretch z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <BottomNavButton 
          active={currentScreen === 'dashboard'} 
          onClick={() => setCurrentScreen('dashboard')}
          icon={<LayoutGrid className="w-4 h-4" />}
          label="Dashboard"
        />
        <BottomNavButton 
          active={false} 
          onClick={() => {}}
          icon={<BarChart3 className="w-4 h-4" />}
          label="Reports"
        />
        <BottomNavButton 
          active={currentScreen === 'settings'} 
          onClick={() => setCurrentScreen('settings')}
          icon={<BadgeCheck className="w-4 h-4" />}
          label="Users"
        />
        <BottomNavButton 
          active={false} 
          onClick={() => {}}
          icon={<LogOut className="w-4 h-4" />}
          label="Logout"
        />
      </footer>

      {/* Payment Modal */}
      <AnimatePresence>
        {isPaymentModalOpen && (
          <PaymentModal 
            total={total} 
            received={receivedAmount} 
            onClose={() => setIsPaymentModalOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-0.5 px-2 py-1 transition-all duration-75 active:scale-95 ease-in-out border-b-2",
        active 
          ? "text-primary bg-surface-container-high border-primary" 
          : "text-outline hover:text-white hover:bg-surface-container-high border-transparent"
      )}
    >
      <div className="scale-75">{icon}</div>
      <span className="font-headline font-bold tracking-tight uppercase text-[7px]">{label}</span>
    </button>
  );
}

function BottomNavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center w-full h-full transition-all duration-150 active:opacity-80",
        active ? "text-primary bg-surface-container-low" : "text-outline hover:bg-surface-container-low hover:text-on-surface"
      )}
    >
      <div className="mb-0.5 scale-75">{icon}</div>
      <span className="font-body text-[8px] font-semibold uppercase tracking-widest">{label}</span>
    </button>
  );
}

function OrdersScreen() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(ORDERS[0]);
  const [filterShift, setFilterShift] = useState('all');
  const [filterDate, setFilterDate] = useState('today');

  const filteredOrders = ORDERS.filter(order => {
    if (filterShift !== 'all' && order.shiftId !== filterShift) return false;
    // Simple date filtering for demo
    if (filterDate === 'today' && !order.timestamp.includes('2026-03-30')) return false;
    return true;
  });

  return (
    <div className="h-full flex bg-surface overflow-hidden relative">
      {/* Left Sidebar: Order History */}
      <div className="w-64 border-r border-outline-variant/10 flex flex-col bg-surface-container-low">
        <div className="p-1.5 border-b border-outline-variant/10">
          <div className="flex items-center justify-between mb-1.5">
            <h2 className="font-headline text-base font-black text-white tracking-tighter uppercase">Historial</h2>
            <div className="flex gap-1">
              <button className="p-0.5 bg-surface-container-highest text-outline hover:text-white transition-all border border-outline-variant/10">
                <Filter className="w-3 h-3" />
              </button>
              <button className="p-0.5 bg-surface-container-highest text-outline hover:text-white transition-all border border-outline-variant/10">
                <Calendar className="w-3 h-3" />
              </button>
            </div>
          </div>
          
          <div className="flex gap-1.5 mb-0.5">
            <select 
              value={filterShift}
              onChange={(e) => setFilterShift(e.target.value)}
              className="flex-1 bg-surface-container-highest border border-outline-variant/20 py-0.5 px-1.5 text-[9px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all appearance-none uppercase font-bold tracking-widest"
            >
              <option value="all">Turnos</option>
              <option value="SHIFT-01">Mañana</option>
              <option value="SHIFT-02">Tarde</option>
            </select>
            <select 
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="flex-1 bg-surface-container-highest border border-outline-variant/20 py-0.5 px-1.5 text-[9px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all appearance-none uppercase font-bold tracking-widest"
            >
              <option value="today">Hoy</option>
              <option value="yesterday">Ayer</option>
              <option value="range">Rango...</option>
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {filteredOrders.map(order => (
            <button
              key={order.id}
              onClick={() => setSelectedOrder(order)}
              className={cn(
                "w-full p-1.5 flex flex-col gap-0.5 border-b border-outline-variant/5 transition-all text-left relative group",
                selectedOrder?.id === order.id 
                  ? "bg-primary/10 border-l-4 border-l-primary" 
                  : "hover:bg-surface-container-high"
              )}
            >
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="font-headline font-black text-on-surface text-[9px] uppercase tracking-tight">{order.id}</span>
                  <span className="text-[7px] text-outline font-bold uppercase tracking-widest">{new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {order.staff}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black text-on-surface">${order.total.toFixed(2)}</span>
                  <span className={cn(
                    "text-[6px] font-black uppercase px-1 py-0 border",
                    order.status === 'done' ? "bg-green-500/10 text-green-500 border-green-500/20" :
                    order.status === 'cancelled' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                    "bg-primary/10 text-primary border-primary/20"
                  )}>
                    {order.status === 'done' ? 'Completado' : order.status === 'cancelled' ? 'Cancelado' : 'Pendiente'}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[7px] text-outline-variant font-bold uppercase tracking-widest flex items-center gap-1">
                  {order.type === 'dine-in' ? <UtensilsCrossed className="w-2 h-2" /> : <Truck className="w-2 h-2" />}
                  {order.type === 'dine-in' ? `Mesa ${order.table}` : 'Llevar'}
                </span>
                <span className="text-[7px] text-outline-variant font-bold uppercase tracking-widest flex items-center gap-1">
                  <CreditCard className="w-2 h-2" />
                  {order.paymentType === 'card' ? 'Tarj' : order.paymentType === 'cash' ? 'Efe' : 'Tra'}
                </span>
              </div>
              <ChevronRight className="absolute right-1 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-outline opacity-0 group-hover:opacity-100 transition-all" />
            </button>
          ))}
        </div>
      </div>

      {/* Right Content: Order Details */}
      <div className="flex-1 flex flex-col bg-surface overflow-hidden">
        {selectedOrder ? (
          <OrderDetailsView order={selectedOrder} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-outline gap-3">
            <ReceiptText className="w-12 h-12 opacity-10" />
            <p className="font-headline font-bold uppercase tracking-widest text-[10px] opacity-30">Selecciona una orden para ver detalles</p>
          </div>
        )}
      </div>
    </div>
  );
}

function OrderDetailsView({ order }: { order: Order }) {
  return (
    <div className="h-full flex flex-col overflow-hidden bg-surface">
      {/* Header */}
      <div className="p-2 border-b border-outline-variant/10 bg-surface-container-low flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-8 h-8 flex items-center justify-center border shadow-lg",
            order.status === 'done' ? "bg-green-500/10 border-green-500/20 text-green-500" :
            order.status === 'cancelled' ? "bg-red-500/10 border-red-500/20 text-red-500" :
            "bg-primary/10 border-primary/20 text-primary"
          )}>
            <ReceiptText className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-base font-black text-white tracking-tighter font-headline uppercase leading-none mb-0.5">{order.id}</h1>
            <div className="flex gap-1.5">
              <span className="px-1.5 py-0 bg-surface-container-highest text-outline text-[7px] font-bold uppercase tracking-widest border border-outline-variant/10">
                {new Date(order.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
              </span>
              <span className="px-1.5 py-0 bg-surface-container-highest text-outline text-[7px] font-bold uppercase tracking-widest border border-outline-variant/10">
                {order.staff}
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-1.5">
          <button className="flex items-center gap-1.5 px-2 py-1 bg-surface-container-highest text-outline font-headline font-black uppercase tracking-widest hover:text-white transition-all active:scale-95 border border-outline-variant/10 text-[9px]">
            <Printer className="w-3 h-3" /> Re-imprimir
          </button>
          {order.status !== 'cancelled' && (
            <button className="flex items-center gap-1.5 px-2 py-1 bg-red-500/10 text-red-500 font-headline font-black uppercase tracking-widest hover:bg-red-500/20 transition-all active:scale-95 border border-red-500/20 text-[9px]">
              <Trash2 className="w-3 h-3" /> Cancelar
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Items List */}
        <div className="flex-1 flex flex-col p-2 overflow-y-auto custom-scrollbar border-r border-outline-variant/10">
          <h3 className="text-[9px] font-bold text-outline uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
            <ShoppingCart className="w-2.5 h-2.5" /> Productos
          </h3>
          <div className="space-y-1.5">
            {order.items.map((item, idx) => (
              <div key={idx} className="bg-surface-container-low p-1.5 border border-outline-variant/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-surface-container-highest flex items-center justify-center text-[10px] font-black text-primary border border-outline-variant/10">
                    {item.quantity}
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-on-surface uppercase">{item.name}</span>
                    {item.modifiers && item.modifiers.length > 0 && (
                      <span className="text-[7px] text-outline-variant font-medium italic">{item.modifiers.join(', ')}</span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] font-black text-on-surface">${(item.price * item.quantity).toFixed(2)}</span>
                  <span className="text-[7px] text-outline">${item.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Summary & Info */}
        <div className="w-64 flex flex-col p-2 bg-surface-container-lowest overflow-y-auto custom-scrollbar">
          <section className="mb-4">
            <h3 className="text-[9px] font-bold text-outline uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
              <Info className="w-2.5 h-2.5" /> Pago & Info
            </h3>
            <div className="bg-surface-container-low p-2 space-y-2 border border-outline-variant/5">
              <div className="flex justify-between items-center">
                <span className="text-[8px] font-bold text-outline uppercase">Método</span>
                <span className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-1">
                  <CreditCard className="w-2.5 h-2.5" />
                  {order.paymentType === 'card' ? 'Tarjeta' : order.paymentType === 'cash' ? 'Efectivo' : 'Transf'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[8px] font-bold text-outline uppercase">Tipo</span>
                <span className="text-[10px] font-black text-on-surface uppercase tracking-widest flex items-center gap-1">
                  {order.type === 'dine-in' ? <UtensilsCrossed className="w-2.5 h-2.5" /> : <Truck className="w-2.5 h-2.5" />}
                  {order.type === 'dine-in' ? 'Comedor' : 'Llevar'}
                </span>
              </div>
              {order.table && (
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-bold text-outline uppercase">Mesa</span>
                  <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">{order.table}</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-outline uppercase">Turno</span>
                <span className="text-xs font-black text-on-surface uppercase tracking-widest">{order.shiftId}</span>
              </div>
            </div>
          </section>

          <section className="mt-auto">
            <div className="bg-surface-container-low p-4 border border-outline-variant/10 shadow-xl">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-[9px] font-bold text-outline uppercase tracking-widest">
                  <span>Subtotal</span>
                  <span>${(order.total / 1.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[9px] font-bold text-outline uppercase tracking-widest">
                  <span>Impuestos (8%)</span>
                  <span>${(order.total - (order.total / 1.08)).toFixed(2)}</span>
                </div>
                <div className="h-px bg-outline-variant/10 my-2" />
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-white uppercase tracking-widest">Total Pagado</span>
                  <span className="text-2xl font-headline font-black text-primary">${order.total.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2 bg-green-500/10 border border-green-500/20">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">Transacción Exitosa</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function CashierScreen() {
  const [isCloseShiftOpen, setIsCloseShiftOpen] = useState(false);
  const [isCashOutOpen, setIsCashOutOpen] = useState(false);
  
  // Mock current shift data
  const currentShift: Shift = {
    id: 'SHIFT-01',
    startTime: '2026-03-30T08:00:00Z',
    staff: 'Alonzo Cardona',
    initialCash: 100.00,
    expectedCash: 350.50,
    expectedTerminal: 420.00,
    status: 'open',
    movements: [
      { id: 'M1', type: 'out', amount: 20.00, reason: 'Compra de Hielo', timestamp: '2026-03-30T09:15:00Z', staff: 'Alonzo' },
      { id: 'M2', type: 'in', amount: 50.00, reason: 'Fondo Adicional', timestamp: '2026-03-30T08:30:00Z', staff: 'Manager' },
    ]
  };

  const totalSales = currentShift.expectedCash + currentShift.expectedTerminal - currentShift.initialCash;

  return (
    <div className="h-full flex flex-col bg-surface overflow-hidden relative">
      <div className="flex-1 flex overflow-hidden">
        {/* Left Pane: Shift Summary & Actions */}
        <div className="w-64 border-r border-outline-variant/10 flex flex-col bg-surface-container-low p-2 overflow-y-auto custom-scrollbar">
          <div className="mb-3">
            <h2 className="font-headline text-base font-black text-white tracking-tighter uppercase mb-0.5">Control de Caja</h2>
            <p className="text-outline font-label tracking-widest uppercase text-[6px]">Gestión de turno y efectivo</p>
          </div>

          <div className="space-y-2">
            <div className="bg-surface-container-lowest p-2 border border-outline-variant/10 shadow-xl">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[7px] font-bold text-outline uppercase tracking-widest">Turno Activo</span>
                  <span className="text-xs font-black text-white uppercase tracking-tight">{currentShift.id}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center py-1 border-b border-outline-variant/5">
                  <span className="text-[8px] font-bold text-outline uppercase">Apertura</span>
                  <span className="text-[9px] font-medium text-on-surface">{new Date(currentShift.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-outline-variant/5">
                  <span className="text-[8px] font-bold text-outline uppercase">Cajero</span>
                  <span className="text-[9px] font-medium text-on-surface">{currentShift.staff}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-[8px] font-bold text-outline uppercase">Fondo Inicial</span>
                  <span className="text-[9px] font-black text-primary">${currentShift.initialCash.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              <button 
                onClick={() => setIsCashOutOpen(true)}
                className="w-full flex items-center justify-center gap-1.5 py-2 bg-surface-container-highest text-outline font-headline font-black uppercase tracking-widest hover:text-white transition-all active:scale-95 border border-outline-variant/10 text-[9px]"
              >
                <ArrowDownCircle className="w-3.5 h-3.5" /> Salida Efectivo
              </button>
              <button 
                onClick={() => setIsCloseShiftOpen(true)}
                className="w-full flex items-center justify-center gap-1.5 py-2 bg-primary text-on-primary font-headline font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all text-[9px]"
              >
                <Lock className="w-3.5 h-3.5" /> Cerrar Turno
              </button>
            </div>
          </div>
        </div>

        {/* Right Pane: Detailed Report & Movements */}
        <div className="flex-1 flex flex-col bg-surface p-2 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="bg-surface-container-low p-2 border-l-4 border-primary shadow-sm">
              <span className="block text-[7px] font-bold text-outline uppercase tracking-widest mb-0.5">Ventas Totales</span>
              <span className="text-xl font-headline font-black text-white">${totalSales.toFixed(2)}</span>
            </div>
            <div className="bg-surface-container-low p-2 border-l-4 border-green-500 shadow-sm">
              <span className="block text-[7px] font-bold text-outline uppercase tracking-widest mb-0.5">Efectivo Caja</span>
              <span className="text-xl font-headline font-black text-green-500">${currentShift.expectedCash.toFixed(2)}</span>
            </div>
            <div className="bg-surface-container-low p-2 border-l-4 border-secondary shadow-sm">
              <span className="block text-[7px] font-bold text-outline uppercase tracking-widest mb-0.5">Ventas Terminal</span>
              <span className="text-xl font-headline font-black text-secondary">${currentShift.expectedTerminal.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <section>
              <h3 className="text-[9px] font-bold text-outline uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
                <ArrowRightLeft className="w-2.5 h-2.5" /> Movimientos
              </h3>
              <div className="bg-surface-container-low overflow-hidden border border-outline-variant/5">
                {currentShift.movements.map(m => (
                  <div key={m.id} className="p-1.5 flex items-center justify-between border-b border-outline-variant/5 hover:bg-surface-container-high transition-colors">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-6 h-6 flex items-center justify-center border",
                        m.type === 'in' ? "bg-green-500/10 border-green-500/20 text-green-500" : "bg-red-500/10 border-red-500/20 text-red-500"
                      )}>
                        {m.type === 'in' ? <ArrowUpCircle className="w-3 h-3" /> : <ArrowDownCircle className="w-3 h-3" />}
                      </div>
                      <div>
                        <span className="block text-[9px] font-bold text-on-surface uppercase">{m.reason}</span>
                        <span className="text-[7px] text-outline uppercase font-bold tracking-widest">{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {m.staff}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={cn(
                        "block text-[10px] font-black",
                        m.type === 'in' ? "text-green-500" : "text-red-500"
                      )}>
                        {m.type === 'in' ? '+' : '-'}${m.amount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
                {currentShift.movements.length === 0 && (
                  <div className="p-4 text-center text-outline opacity-30 uppercase font-bold tracking-widest text-[7px]">
                    Sin movimientos
                  </div>
                )}
              </div>
            </section>

            <section>
              <h3 className="text-[9px] font-bold text-outline uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
                <BarChart3 className="w-2.5 h-2.5" /> Categorías
              </h3>
              <div className="bg-surface-container-low p-2 border border-outline-variant/5 space-y-2">
                {[
                  { label: 'Comida', amount: 245.00, color: 'bg-primary' },
                  { label: 'Bebidas', amount: 120.50, color: 'bg-secondary' },
                  { label: 'Postres', amount: 45.00, color: 'bg-tertiary' },
                  { label: 'Otros', amount: 12.00, color: 'bg-outline' },
                ].map((cat, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-center text-[8px] font-bold uppercase tracking-widest">
                      <span className="text-outline">{cat.label}</span>
                      <span className="text-white">${cat.amount.toFixed(2)}</span>
                    </div>
                    <div className="h-1 bg-surface-container-highest overflow-hidden">
                      <div 
                        className={cn("h-full", cat.color)} 
                        style={{ width: `${(cat.amount / totalSales) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {isCloseShiftOpen && (
          <CloseShiftModal 
            shift={currentShift} 
            onClose={() => setIsCloseShiftOpen(false)} 
          />
        )}
        {isCashOutOpen && (
          <CashOutModal 
            onClose={() => setIsCashOutOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function CloseShiftModal({ shift, onClose }: { shift: Shift, onClose: () => void }) {
  const [actualCash, setActualCash] = useState('');
  const [actualTerminal, setActualTerminal] = useState('');
  const [step, setStep] = useState<'input' | 'preview'>('input');

  const cashDiff = parseFloat(actualCash || '0') - shift.expectedCash;
  const terminalDiff = parseFloat(actualTerminal || '0') - shift.expectedTerminal;
  const totalDiff = cashDiff + terminalDiff;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-lg bg-surface-container-low border border-outline-variant/20 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-lowest">
          <div>
            <h2 className="text-2xl font-black text-white tracking-tighter font-headline uppercase leading-none mb-1">Cierre de Turno</h2>
            <p className="text-outline font-label tracking-widest uppercase text-[8px]">Conciliación y arqueo de caja</p>
          </div>
          <button onClick={onClose} className="p-2 bg-surface-container-highest text-outline hover:text-white transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto custom-scrollbar">
          {step === 'input' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-outline uppercase tracking-widest ml-1">Efectivo Real en Caja</label>
                  <div className="relative">
                    <Banknote className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                    <input 
                      type="number" 
                      value={actualCash}
                      onChange={(e) => setActualCash(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-surface-container-lowest border border-outline-variant/20 py-3 pl-10 pr-4 text-lg font-black text-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                    />
                  </div>
                  <div className="flex justify-between px-1">
                    <span className="text-[8px] text-outline uppercase font-bold">Esperado</span>
                    <span className="text-[8px] text-on-surface font-black">${shift.expectedCash.toFixed(2)}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-outline uppercase tracking-widest ml-1">Ventas Real Terminal</label>
                  <div className="relative">
                    <Terminal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                    <input 
                      type="number" 
                      value={actualTerminal}
                      onChange={(e) => setActualTerminal(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-surface-container-lowest border border-outline-variant/20 py-3 pl-10 pr-4 text-lg font-black text-white focus:outline-none focus:ring-2 focus:ring-secondary/30 transition-all"
                    />
                  </div>
                  <div className="flex justify-between px-1">
                    <span className="text-[8px] text-outline uppercase font-bold">Esperado</span>
                    <span className="text-[8px] text-on-surface font-black">${shift.expectedTerminal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className={cn(
                "p-4 border flex items-center justify-between",
                totalDiff === 0 ? "bg-green-500/10 border-green-500/20" : 
                totalDiff > 0 ? "bg-blue-500/10 border-blue-500/20" : "bg-red-500/10 border-red-500/20"
              )}>
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 flex items-center justify-center",
                    totalDiff === 0 ? "bg-green-500/20 text-green-500" : 
                    totalDiff > 0 ? "bg-blue-500/20 text-blue-500" : "bg-red-500/20 text-red-500"
                  )}>
                    {totalDiff === 0 ? <CheckCircle2 className="w-6 h-6" /> : <ArrowRightLeft className="w-6 h-6" />}
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-widest">
                      {totalDiff === 0 ? 'Caja Cuadrada' : totalDiff > 0 ? 'Sobrante Detectado' : 'Faltante Detectado'}
                    </span>
                    <span className="text-[8px] text-outline uppercase font-bold">Diferencia total en el arqueo</span>
                  </div>
                </div>
                <span className={cn(
                  "text-2xl font-headline font-black",
                  totalDiff === 0 ? "text-green-500" : 
                  totalDiff > 0 ? "text-blue-500" : "text-red-500"
                )}>
                  {totalDiff > 0 ? '+' : ''}{totalDiff.toFixed(2)}
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white p-8 text-black font-mono shadow-inner relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-black/10"></div>
                <div className="text-center mb-6 border-b-2 border-dashed border-black/20 pb-4">
                  <h3 className="text-xl font-black uppercase tracking-tighter">FATBOY POS</h3>
                  <p className="text-[10px] font-bold">REPORTE DE CIERRE DE CAJA</p>
                  <p className="text-[8px]">{new Date().toLocaleString()}</p>
                </div>
                
                <div className="space-y-2 text-[10px]">
                  <div className="flex justify-between"><span>TURNO:</span><span>{shift.id}</span></div>
                  <div className="flex justify-between"><span>CAJERO:</span><span>{shift.staff}</span></div>
                  <div className="h-px bg-black/10 my-2"></div>
                  <div className="flex justify-between font-bold"><span>VENTAS EFECTIVO:</span><span>${shift.expectedCash.toFixed(2)}</span></div>
                  <div className="flex justify-between font-bold"><span>VENTAS TARJETA:</span><span>${shift.expectedTerminal.toFixed(2)}</span></div>
                  <div className="flex justify-between font-bold"><span>FONDO INICIAL:</span><span>${shift.initialCash.toFixed(2)}</span></div>
                  <div className="h-px bg-black/10 my-2"></div>
                  <div className="flex justify-between"><span>EFECTIVO REAL:</span><span>${actualCash}</span></div>
                  <div className="flex justify-between"><span>TARJETA REAL:</span><span>${actualTerminal}</span></div>
                  <div className="h-px bg-black/10 my-2"></div>
                  <div className="flex justify-between text-lg font-black">
                    <span>DIFERENCIA:</span>
                    <span>${totalDiff.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="mt-8 text-center border-t-2 border-dashed border-black/20 pt-4">
                  <p className="text-[8px] font-bold uppercase">*** FIN DEL REPORTE ***</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10 flex gap-3">
          {step === 'input' ? (
            <>
              <button 
                onClick={onClose}
                className="flex-1 py-3 bg-surface-container-highest text-outline font-headline font-black uppercase tracking-widest hover:text-white transition-all text-[10px]"
              >
                Cancelar
              </button>
              <button 
                onClick={() => setStep('preview')}
                className="flex-1 py-3 bg-primary text-on-primary font-headline font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:brightness-110 transition-all text-[10px]"
              >
                Vista Previa
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => setStep('input')}
                className="flex-1 py-3 bg-surface-container-highest text-outline font-headline font-black uppercase tracking-widest hover:text-white transition-all text-[10px]"
              >
                Atrás
              </button>
              <button 
                onClick={onClose}
                className="flex-1 py-3 bg-green-500 text-white font-headline font-black uppercase tracking-widest shadow-lg shadow-green-500/20 hover:brightness-110 transition-all text-[10px]"
              >
                Confirmar Cierre
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function CashOutModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-md bg-surface-container-low border border-outline-variant/20 shadow-2xl overflow-hidden"
      >
        <div className="p-5 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-lowest">
          <div>
            <h2 className="text-xl font-black text-white tracking-tighter font-headline uppercase leading-none mb-1">Salida de Efectivo</h2>
            <p className="text-outline font-label tracking-widest uppercase text-[8px]">Retiro de dinero de la caja</p>
          </div>
          <button onClick={onClose} className="p-2 bg-surface-container-highest text-outline hover:text-white transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-outline uppercase tracking-widest ml-1">Monto a Retirar</label>
            <div className="relative">
              <Banknote className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
              <input 
                type="number" 
                placeholder="0.00"
                className="w-full bg-surface-container-lowest border border-outline-variant/20 py-3 pl-10 pr-4 text-lg font-black text-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-outline uppercase tracking-widest ml-1">Concepto / Motivo</label>
            <textarea 
              placeholder="Ej. Pago a proveedor de pan..."
              rows={3}
              className="w-full bg-surface-container-lowest border border-outline-variant/20 p-3 text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button 
              onClick={onClose}
              className="flex-1 py-3 bg-surface-container-highest text-outline font-headline font-black uppercase tracking-widest hover:text-white transition-all text-[10px]"
            >
              Cancelar
            </button>
            <button 
              onClick={onClose}
              className="flex-1 py-3 bg-primary text-on-primary font-headline font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:brightness-110 transition-all text-[10px]"
            >
              Registrar Salida
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function CustomersScreen() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(CUSTOMERS[0]);
  const [isAddingNew, setIsAddingNew] = useState(false);

  const filteredCustomers = CUSTOMERS.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex bg-surface overflow-hidden relative">
      {/* Left Sidebar: Customer List */}
      <div className="w-52 border-r border-outline-variant/10 flex flex-col bg-surface-container-low">
        <div className="p-1.5 border-b border-outline-variant/10">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-headline text-sm font-black text-white tracking-tighter uppercase">Clientes</h2>
            <button 
              onClick={() => {
                setIsAddingNew(true);
              }}
              className="p-0.5 bg-primary text-on-primary hover:bg-primary-container transition-all active:scale-95"
            >
              <UserPlus className="w-3 h-3" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-outline" />
            <input 
              type="text" 
              placeholder="Buscar..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface-container-highest border border-outline-variant/20 py-0.5 pl-7 pr-1.5 text-[9px] text-on-surface placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {filteredCustomers.map(customer => (
            <button
              key={customer.id}
              onClick={() => {
                setSelectedCustomer(customer);
                setIsAddingNew(false);
              }}
              className={cn(
                "w-full p-1.5 flex flex-col gap-0 border-b border-outline-variant/5 transition-all text-left",
                selectedCustomer?.id === customer.id && !isAddingNew 
                  ? "bg-primary/10 border-l-4 border-l-primary" 
                  : "hover:bg-surface-container-high"
              )}
            >
              <div className="flex justify-between items-start">
                <span className="font-headline font-bold text-on-surface text-[10px] uppercase tracking-tight truncate max-w-[120px]">{customer.name}</span>
                <span className="text-[7px] font-bold text-primary bg-primary/10 px-1 py-0">{customer.loyaltyPoints} pts</span>
              </div>
              <span className="text-[7px] text-outline font-medium">{customer.phone}</span>
              <div className="flex justify-between items-center mt-0.5">
                <span className="text-[6px] text-outline-variant uppercase font-bold tracking-widest">Gasto</span>
                <span className="text-[8px] font-black text-on-surface">${customer.totalSpent.toFixed(2)}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Content: Details */}
      <div className="flex-1 flex flex-col bg-surface overflow-hidden">
        {selectedCustomer ? (
          <CustomerDetails customer={selectedCustomer} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-outline gap-3">
            <Users className="w-12 h-12 opacity-10" />
            <p className="font-headline font-bold uppercase tracking-widest text-[10px] opacity-30">Selecciona un cliente para ver detalles</p>
          </div>
        )}
      </div>

      {/* Floating Modal for New Customer */}
      {isAddingNew && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsAddingNew(false)}
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="relative w-full max-w-md bg-surface-container-low border border-outline-variant/20 shadow-2xl overflow-hidden"
          >
            <CustomerForm onCancel={() => setIsAddingNew(false)} />
          </motion.div>
        </div>
      )}
    </div>
  );
}

function CustomerDetails({ customer }: { customer: Customer }) {
  return (
    <div className="h-full flex flex-col p-1.5 overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-start mb-1.5">
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 bg-surface-container-highest flex items-center justify-center text-sm font-headline font-black text-primary border border-primary/20 shadow-lg">
            {customer.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-sm font-black text-white tracking-tighter font-headline uppercase leading-none mb-0">{customer.name}</h1>
            <div className="flex gap-1">
              <span className="px-1 py-0 bg-primary/10 text-primary text-[6px] font-bold uppercase tracking-widest border border-primary/20">VIP</span>
              <span className="px-1 py-0 bg-surface-container-highest text-outline text-[6px] font-bold uppercase tracking-widest border border-outline-variant/10">#{customer.id}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-0.5">
          <button className="p-1 bg-surface-container-highest text-outline hover:text-white transition-all active:scale-95 border border-outline-variant/10">
            <Edit3 className="w-3 h-3" />
          </button>
          <button className="p-1 bg-surface-container-highest text-outline hover:text-white transition-all active:scale-95 border border-outline-variant/10">
            <History className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1 mb-2">
        <div className="bg-surface-container-low p-1 border-l-2 border-primary">
          <span className="block text-[6px] font-bold text-outline uppercase tracking-widest mb-0">Puntos</span>
          <span className="text-xs font-headline font-black text-primary">{customer.loyaltyPoints}</span>
        </div>
        <div className="bg-surface-container-low p-1 border-l-2 border-secondary">
          <span className="block text-[6px] font-bold text-outline uppercase tracking-widest mb-0">Gasto</span>
          <span className="text-xs font-headline font-black text-on-surface">${customer.totalSpent.toFixed(0)}</span>
        </div>
        <div className="bg-surface-container-low p-1 border-l-2 border-tertiary">
          <span className="block text-[6px] font-bold text-outline uppercase tracking-widest mb-0">Última</span>
          <span className="text-xs font-headline font-black text-on-surface">{customer.lastVisit.split(' ')[0]}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2">
          <section>
            <h3 className="text-[7px] font-bold text-outline uppercase tracking-[0.2em] mb-1.5 flex items-center gap-1">
              <Info className="w-2 h-2" /> Info
            </h3>
            <div className="bg-surface-container-low p-2 space-y-1.5 border border-outline-variant/5">
              <div className="flex justify-between items-center border-b border-outline-variant/10 pb-1">
                <span className="text-[7px] font-bold text-outline uppercase">Email</span>
                <span className="text-[9px] font-medium text-on-surface truncate max-w-[90px]">{customer.email}</span>
              </div>
              <div className="flex justify-between items-center border-b border-outline-variant/10 pb-1">
                <span className="text-[7px] font-bold text-outline uppercase">Tel</span>
                <span className="text-[9px] font-medium text-on-surface">{customer.phone}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-[7px] font-bold text-outline uppercase mt-0.5">Dir</span>
                <span className="text-[9px] font-medium text-on-surface text-right max-w-[110px]">{customer.address || 'N/A'}</span>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-[7px] font-bold text-outline uppercase tracking-[0.2em] mb-1.5 flex items-center gap-1">
              <Timer className="w-2 h-2" /> Notas
            </h3>
            <div className="bg-surface-container-low p-2 border border-outline-variant/5 min-h-[40px]">
              <p className="text-[9px] text-outline-variant italic leading-tight">
                {customer.notes || "Sin notas."}
              </p>
            </div>
          </section>
        </div>

        <section>
          <h3 className="text-[7px] font-bold text-outline uppercase tracking-[0.2em] mb-1.5 flex items-center gap-1">
            <ReceiptText className="w-2 h-2" /> Historial
          </h3>
          <div className="bg-surface-container-low overflow-hidden border border-outline-variant/5">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="p-1.5 flex items-center justify-between border-b border-outline-variant/5 hover:bg-surface-container-high transition-colors cursor-pointer">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-surface-container-highest flex items-center justify-center">
                    <ReceiptText className="w-2 h-2 text-outline" />
                  </div>
                  <div>
                    <span className="block text-[8px] font-bold text-on-surface">#450{i}</span>
                    <span className="text-[7px] text-outline">2{i} Mar</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] font-black text-on-surface">${(Math.random() * 50 + 20).toFixed(0)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function CustomerForm({ onCancel }: { onCancel: () => void }) {
  return (
    <div className="flex flex-col p-3 overflow-y-auto custom-scrollbar max-h-[85vh]">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-sm font-black text-white tracking-tighter font-headline uppercase leading-none mb-0">Nuevo Cliente</h1>
          <p className="text-outline font-label tracking-widest uppercase text-[6px]">Registrar en base de datos</p>
        </div>
        <button 
          onClick={onCancel}
          className="p-1 bg-surface-container-highest text-outline hover:text-white transition-all active:scale-95 border border-outline-variant/10"
        >
          <X className="w-3 h-3" />
        </button>
      </div>

      <div className="space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-0.5">
            <label className="text-[6px] font-bold text-outline uppercase tracking-widest ml-1">Nombre Completo</label>
            <input 
              type="text" 
              placeholder="Ej. Juan Pérez"
              className="w-full bg-surface-container-low border border-outline-variant/20 p-1.5 text-[9px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
            />
          </div>
          <div className="space-y-0.5">
            <label className="text-[6px] font-bold text-outline uppercase tracking-widest ml-1">Teléfono</label>
            <input 
              type="tel" 
              placeholder="+1 555-0000"
              className="w-full bg-surface-container-low border border-outline-variant/20 p-1.5 text-[9px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
            />
          </div>
          <div className="space-y-0.5">
            <label className="text-[6px] font-bold text-outline uppercase tracking-widest ml-1">Email</label>
            <input 
              type="email" 
              placeholder="juan@ejemplo.com"
              className="w-full bg-surface-container-low border border-outline-variant/20 p-1.5 text-[9px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
            />
          </div>
          <div className="space-y-0.5">
            <label className="text-[6px] font-bold text-outline uppercase tracking-widest ml-1">Categoría</label>
            <select className="w-full bg-surface-container-low border border-outline-variant/20 p-1.5 text-[9px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all appearance-none">
              <option>Estándar</option>
              <option>VIP</option>
              <option>Corporativo</option>
            </select>
          </div>
        </div>

        <div className="space-y-0.5">
          <label className="text-[6px] font-bold text-outline uppercase tracking-widest ml-1">Dirección (Opcional)</label>
          <textarea 
            placeholder="Calle, Número, Ciudad..."
            rows={2}
            className="w-full bg-surface-container-low border border-outline-variant/20 p-1.5 text-[9px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all resize-none"
          ></textarea>
        </div>

        <div className="space-y-0.5">
          <label className="text-[6px] font-bold text-outline uppercase tracking-widest ml-1">Notas Internas</label>
          <textarea 
            placeholder="Preferencias, alergias, etc..."
            rows={2}
            className="w-full bg-surface-container-low border border-outline-variant/20 p-1.5 text-[9px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all resize-none"
          ></textarea>
        </div>

        <div className="flex gap-1.5 pt-1">
          <button className="flex-1 bg-primary text-on-primary font-headline font-black uppercase tracking-widest py-1.5 shadow-lg shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all text-[9px]">
            Guardar Cliente
          </button>
          <button 
            onClick={onCancel}
            className="px-3 bg-surface-container-highest text-outline font-headline font-black uppercase tracking-widest py-1.5 hover:text-white transition-all active:scale-[0.98] text-[9px]"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

function DashboardScreen() {
  return (
    <div className="h-full flex flex-col items-center justify-center relative bg-surface-dim">
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20 pointer-events-none">
        <div className="w-[400px] h-[400px] bg-primary/10 blur-[80px]"></div>
      </div>
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-4 flex flex-col items-center">
          <div className="w-10 h-10 bg-primary flex items-center justify-center shadow-[0_0_30px_rgba(76,214,255,0.4)] mb-3">
            <ShoppingCart className="w-6 h-6 text-on-primary fill-current" />
          </div>
          <h2 className="text-5xl font-black text-white tracking-tighter font-headline uppercase select-none leading-none">
            FATBOY<span className="text-primary">.</span>POS
          </h2>
          <p className="text-outline font-label tracking-[0.5em] uppercase text-[9px] mt-1.5 font-bold">Heavyweight System v5.0.0</p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 w-full max-w-xl px-2">
          <StatusCard label="Active Stations" value="12" status="Online" color="primary" />
          <StatusCard label="Open Orders" value="08" status="Processing" color="tertiary" />
          <StatusCard label="Shift Time" value="06:42" status="EST" color="secondary" />
        </div>
      </div>
    </div>
  );
}

function StatusCard({ label, value, status, color }: { label: string, value: string, status: string, color: string, key?: any }) {
  const borderColors: Record<string, string> = {
    primary: "border-primary/40",
    tertiary: "border-tertiary/40",
    secondary: "border-secondary/40",
  };
  const textColors: Record<string, string> = {
    primary: "text-primary",
    tertiary: "text-tertiary",
    secondary: "text-outline",
  };

  return (
    <div className={cn("bg-surface-container-low p-2 flex flex-col justify-between h-16 border-l-4", borderColors[color])}>
      <span className="text-outline text-[7px] font-bold uppercase tracking-widest">{label}</span>
      <div className="flex items-end justify-between">
        <span className="text-xl font-headline font-bold text-on-surface">{value}</span>
        <span className={cn("text-[7px] font-bold uppercase", textColors[color])}>{status}</span>
      </div>
    </div>
  );
}

function SalesScreen({ cart, setCart, onPay }: { cart: CartItem[], setCart: any, onPay: () => void }) {
  const [activeCategory, setActiveCategory] = useState('All Items');
  const categories = ['All Items', 'Burgers', 'Sides', 'Drinks', 'Desserts', 'Combos', 'Add-Ons'];

  const filteredProducts = activeCategory === 'All Items' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="h-full flex overflow-hidden">
      <div className="flex-1 flex flex-col bg-surface-container-low p-1.5 gap-1.5 overflow-hidden">
        {/* Category Bar */}
        <div className="flex gap-1 pb-1 overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-2.5 py-1 font-headline font-extrabold uppercase text-[7px] tracking-wider whitespace-nowrap transition-all active:scale-95",
                activeCategory === cat 
                  ? "bg-primary text-on-primary" 
                  : "bg-surface-container-high text-on-surface-variant hover:bg-surface-bright"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-1">
            {filteredProducts.map(product => (
              <button
                key={product.id}
                onClick={() => {
                  const existing = cart.find(item => item.id === product.id);
                  if (existing) {
                    setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
                  } else {
                    setCart([...cart, { ...product, quantity: 1 }]);
                  }
                }}
                className="relative group aspect-square bg-surface-container-highest overflow-hidden active:scale-95 transition-transform border border-outline-variant/10 hover:border-primary/50 flex flex-col"
              >
                <div className="absolute inset-0 z-0">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center opacity-5">
                      <UtensilsCrossed className="w-5 h-5 text-outline" />
                    </div>
                  )}
                </div>
                <div className="relative z-10 flex-1 p-1 flex flex-col justify-between items-center text-center">
                  <span className="text-on-surface font-headline font-black text-[8px] uppercase leading-tight tracking-tight mt-0.5 line-clamp-2">
                    {product.name}
                  </span>
                  <span className="text-primary font-black text-[8px] mt-auto">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              </button>
            ))}
            {/* Add placeholders */}
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square bg-surface-container-highest/10 border border-dashed border-outline-variant/20 flex items-center justify-center">
                <PlusCircle className="w-3.5 h-3.5 text-outline/10" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Sidebar */}
      <aside className="w-[240px] bg-surface flex flex-col border-l border-outline-variant/10 shadow-2xl">
        <div className="p-2.5 bg-surface-container-highest/30">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-headline font-black text-base tracking-tight text-on-surface leading-none">Ticket #4502</h2>
              <p className="text-[7px] text-outline font-bold uppercase tracking-widest mt-0.5">Dine-In • Table 12</p>
            </div>
            <button className="p-1 text-outline hover:text-white transition-colors">
              <Edit3 className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-1.5 space-y-1 custom-scrollbar">
          {cart.map((item, idx) => (
            <div key={idx} className="flex items-start gap-1.5 p-1 bg-surface-container-high border border-outline-variant/5">
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[9px] text-on-surface leading-tight">{item.quantity}x {item.name}</span>
                  <span className="font-bold text-[9px] text-on-surface">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                {item.modifiers && (
                  <ul className="mt-0.5 space-y-0.5">
                    {item.modifiers.map((mod, midx) => (
                      <li key={midx} className="flex items-center gap-1">
                        <span className="w-0.5 h-0.5 bg-tertiary-container"></span>
                        <span className="text-[7px] text-outline font-medium">{mod}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-2.5 bg-surface-container-low/50 border-t border-outline-variant/10">
          <div className="flex justify-between items-baseline">
            <span className="font-headline font-black text-neutral-300 uppercase text-[8px] tracking-widest">Total</span>
            <span className="font-headline font-black text-primary text-xl tracking-tighter">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Bar */}
        <div className="h-12 bg-surface-container-lowest flex items-center px-2.5 gap-1.5 border-t border-white/5">
          <button className="flex items-center gap-1 text-error font-headline font-extrabold uppercase text-[7px] tracking-widest px-1 py-0.5 hover:bg-error-container/10 transition-colors">
            <X className="w-2.5 h-2.5" /> Cancel
          </button>
          <button className="flex items-center gap-1 text-outline font-headline font-extrabold uppercase text-[7px] tracking-widest px-1 py-0.5 hover:bg-surface-container-high transition-colors">
            <Save className="w-2.5 h-2.5" /> Save
          </button>
          <button 
            onClick={onPay}
            className="ml-auto bg-primary text-on-primary px-3 py-1.5 font-headline font-black uppercase text-[9px] tracking-tighter shadow-[0_0_15px_rgba(76,214,255,0.2)] active:scale-95 transition-all"
          >
            Pay Now
          </button>
        </div>
      </aside>
    </div>
  );
}

function FloorPlanScreen() {
  return (
    <div className="h-full flex overflow-hidden w-full">
      <section className="flex-1 p-2 overflow-y-auto bg-surface relative custom-scrollbar">
        <div className="mb-2 flex justify-between items-end">
          <div>
            <h1 className="font-headline text-lg font-extrabold tracking-tight">DINING ROOM</h1>
            <p className="text-outline text-[9px]">Zone A • 12 Active Tables</p>
          </div>
          <div className="flex gap-1.5">
            <LegendItem color="border-outline-variant/30" label="Available" />
            <LegendItem color="bg-surface-container-high" label="Occupied" />
            <LegendItem color="bg-primary/20 border border-primary" label="Selected" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
          {TABLES.map(table => (
            <TableCard key={table.id} table={table} />
          ))}
          <div className="col-span-2 lg:col-span-3 h-14 bg-surface-container-low flex items-center px-2.5 border-l-4 border-surface-bright self-start">
            <div>
              <span className="block text-[7px] font-bold text-outline uppercase">Bar Section</span>
              <span className="font-headline text-sm font-bold uppercase">12 STOOLS AVAILABLE</span>
            </div>
          </div>
        </div>
      </section>

      <aside className="w-[250px] bg-surface-container flex flex-col shadow-2xl z-10 border-l border-white/5">
        <div className="p-2.5 bg-surface-container-high border-b border-white/5">
          <div className="flex justify-between items-start mb-1.5">
            <div>
              <h3 className="font-headline text-base font-black text-on-surface">TABLE 05</h3>
              <p className="text-[7px] text-outline font-bold uppercase tracking-widest">Server: Marcus V.</p>
            </div>
            <div className="text-right">
              <span className="block text-primary font-headline font-black text-base leading-none">$58.42</span>
              <span className="text-[7px] text-outline font-bold uppercase">3 Items Ordered</span>
            </div>
          </div>
          <div className="flex gap-1">
            <span className="px-1 py-0.5 bg-tertiary-container text-on-tertiary-container text-[7px] font-bold">NO ONIONS</span>
            <span className="px-1 py-0.5 bg-surface-bright text-on-surface text-[7px] font-bold">RUSH ORDER</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-1.5 space-y-1 custom-scrollbar">
          <OrderItem quantity={2} name="Classic Burger" modifiers={['Medium Rare', 'Extra Cheese']} price={32.00} />
          <OrderItem quantity={1} name="Soda" modifiers={['Coca-Cola']} price={4.50} />
          <OrderItem quantity={1} name="Truffle Fries" modifiers={['Large Portion']} price={14.00} />
        </div>

        <div className="p-2.5 bg-surface-container-lowest border-t border-white/5">
          <div className="space-y-1 mb-2">
            <div className="flex justify-between text-[7px] text-outline">
              <span>SUBTOTAL</span>
              <span className="font-bold">$50.50</span>
            </div>
            <div className="flex justify-between text-[7px] text-outline">
              <span>TAX (15.7%)</span>
              <span className="font-bold">$7.92</span>
            </div>
            <div className="border-t border-white/5 my-1.5"></div>
            <div className="flex justify-between items-end">
              <span className="font-headline font-black text-outline uppercase tracking-tighter text-[8px]">Total Due</span>
              <span className="font-headline text-xl font-black text-primary tracking-tighter">$58.42</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1">
            <ActionBtn icon={<Printer className="w-2.5 h-2.5" />} label="Print Bill" variant="secondary" />
            <ActionBtn icon={<CreditCard className="w-2.5 h-2.5" />} label="Pay Bill" variant="primary" />
            <ActionBtn icon={<Split className="w-2.5 h-2.5" />} label="Split Bill" variant="outline" />
            <ActionBtn icon={<PlusCircle className="w-2.5 h-2.5" />} label="Add Products" variant="bright" />
          </div>
        </div>
      </aside>
    </div>
  );
}

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={cn("w-2.5 h-2.5", color)}></div>
      <span className="text-[9px] uppercase tracking-widest text-outline font-bold">{label}</span>
    </div>
  );
}

function TableCard({ table }: { table: Table, key?: any }) {
  const isSelected = table.status === 'selected';
  const isOccupied = table.status === 'occupied' || table.status === 'check-requested';

  return (
    <div className={cn(
      "aspect-square flex flex-col items-center justify-center transition-all cursor-pointer group relative overflow-hidden",
      table.status === 'available' && "border border-outline-variant/20 bg-surface-container-lowest/30 hover:bg-surface-container-low",
      isOccupied && "bg-surface-container-highest shadow-xl",
      isSelected && "bg-primary/10 border-2 border-primary shadow-[0_0_15px_rgba(76,214,255,0.2)]"
    )}>
      {isSelected && <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>}
      
      {table.timer && (
        <div className={cn("flex items-center gap-1 text-[8px] font-bold uppercase mb-0.5", isSelected ? "text-primary" : "text-primary/70")}>
          <Timer className="w-2.5 h-2.5" /> {table.timer}
        </div>
      )}
      
      <span className={cn("text-[8px] font-headline font-bold", isSelected ? "text-primary" : "text-outline group-hover:text-neutral-400")}>TABLE</span>
      <span className={cn("text-3xl font-headline font-black", isSelected ? "text-primary" : isOccupied ? "text-on-surface" : "text-neutral-700 group-hover:text-neutral-500")}>
        {table.id}
      </span>
      
      {table.guests ? (
        <div className="mt-1.5 flex -space-x-1">
          {table.guests.map((g, i) => (
            <div key={i} className="w-4 h-4 bg-surface-bright border-2 border-surface-container-highest flex items-center justify-center text-[7px] font-bold">
              {g}
            </div>
          ))}
        </div>
      ) : (
        <span className={cn("mt-1.5 text-[8px] font-bold uppercase tracking-tighter", isSelected ? "bg-primary text-on-primary px-1.5 py-0.5" : table.status === 'check-requested' ? "text-error" : "text-outline")}>
          {table.status === 'check-requested' ? "CHECK REQ" : `${table.seats} SEATS`}
        </span>
      )}
    </div>
  );
}

function OrderItem({ quantity, name, modifiers, price }: { quantity: number, name: string, modifiers: string[], price: number }) {
  return (
    <div className="bg-surface-container-low p-2.5 border-l-2 border-primary/20">
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <span className="font-headline font-extrabold text-primary text-xs">{quantity}x</span>
          <div>
            <h4 className="font-headline text-[11px] font-bold uppercase tracking-wide leading-tight">{name}</h4>
            {modifiers.map((m, i) => <p key={i} className="text-[9px] text-outline mt-0.5">• {m}</p>)}
          </div>
        </div>
        <span className="font-headline font-bold text-[11px]">${price.toFixed(2)}</span>
      </div>
    </div>
  );
}

function ActionBtn({ icon, label, variant }: { icon: ReactNode, label: string, variant: 'primary' | 'secondary' | 'outline' | 'bright' }) {
  const styles = {
    primary: "bg-primary text-on-primary shadow-[0_2px_10px_rgba(76,214,255,0.3)] hover:bg-primary-fixed-dim",
    secondary: "bg-secondary-container text-on-secondary-container hover:brightness-110",
    outline: "border border-outline-variant/30 hover:bg-surface-bright",
    bright: "bg-surface-bright text-on-surface hover:brightness-125",
  };

  return (
    <button className={cn("flex items-center justify-center gap-1.5 py-2 font-headline font-bold text-[9px] uppercase tracking-widest active:scale-95 transition-all", styles[variant])}>
      {icon} {label}
    </button>
  );
}

function KitchenScreen() {
  const orders: Order[] = [
    { id: '4501', staff: 'Alex', items: [{ ...PRODUCTS[0], quantity: 2, modifiers: ['No Onions', '+ Extra Cheese'] }, { ...PRODUCTS[2], quantity: 1 }, { ...PRODUCTS[4], quantity: 1 }], status: 'awaiting', timestamp: '02:45', type: 'dine-in', total: 35.50 },
    { id: '4502', staff: 'Sam', items: [{ ...PRODUCTS[1], quantity: 1, modifiers: ['Gluten Free'] }, { ...PRODUCTS[5], quantity: 2 }], status: 'prepping', timestamp: '07:12', type: 'dine-in', total: 28.99 },
    { id: '4499', staff: 'Chris', items: [{ ...PRODUCTS[0], quantity: 4 }, { ...PRODUCTS[2], quantity: 4 }, { ...PRODUCTS[4], quantity: 4 }], status: 'awaiting', timestamp: '12:30', type: 'takeaway', total: 82.00 },
    { id: '4503', staff: 'Alex', items: [{ ...PRODUCTS[6], quantity: 1, modifiers: ['Dressing on side'] }, { ...PRODUCTS[4], quantity: 1 }], status: 'awaiting', timestamp: '01:15', type: 'dine-in', total: 15.50 },
  ];

  return (
    <div className="h-full flex flex-col bg-surface overflow-hidden">
      <div className="py-1.5 px-2.5 bg-surface-container-low flex items-center justify-between border-b border-outline-variant/10">
        <div className="flex gap-1">
          <button className="px-2.5 py-0.5 bg-primary text-on-primary font-bold text-[7px] tracking-widest uppercase">All</button>
          {['Main Course', 'Sides', 'Drinks', 'Desserts'].map(cat => (
            <button key={cat} className="px-2.5 py-0.5 bg-surface-container-highest text-on-surface-variant font-bold text-[7px] tracking-widest uppercase hover:bg-surface-bright transition-colors">
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-[7px] font-bold uppercase text-outline">
          <div className="flex items-center gap-1"><span className="w-1 h-1 bg-green-500"></span> Normal</div>
          <div className="flex items-center gap-1"><span className="w-1 h-1 bg-yellow-500"></span> Late</div>
          <div className="flex items-center gap-1"><span className="w-1 h-1 bg-red-500"></span> Urgent</div>
        </div>
      </div>

      <main className="p-2 overflow-y-auto custom-scrollbar">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1.5">
          {orders.map(order => (
            <KitchenCard key={order.id} order={order} />
          ))}
        </div>
      </main>
    </div>
  );
}

function KitchenCard({ order }: { order: Order, key?: any }) {
  const isLate = parseInt(order.timestamp.split(':')[0]) > 5;
  const isUrgent = parseInt(order.timestamp.split(':')[0]) > 10;

  return (
    <div className={cn(
      "bg-surface-container flex flex-col h-full shadow-xl overflow-hidden group border-t-2",
      isUrgent ? "border-red-500" : isLate ? "border-yellow-500" : "border-transparent"
    )}>
      <div className="p-2 flex justify-between items-start bg-surface-container-high">
        <div>
          <h3 className="font-headline text-lg font-black text-on-surface leading-none">#{order.id}</h3>
          <p className={cn("text-[7px] font-bold tracking-widest uppercase mt-0.5", isUrgent ? "text-red-500" : isLate ? "text-yellow-500" : "text-outline")}>
            {order.status === 'prepping' ? 'In Prep' : 'Awaiting'}
          </p>
        </div>
        <div className={cn(
          "flex items-center gap-1 px-1.5 py-0.5 border",
          isUrgent ? "bg-red-500/10 text-red-500 border-red-500/20" : isLate ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" : "bg-green-500/10 text-green-400 border-green-500/20"
        )}>
          <Timer className="w-2 h-2" />
          <span className="font-body font-bold text-[9px]">{order.timestamp}</span>
        </div>
      </div>
      <div className="flex-grow p-2 space-y-1.5">
        <div className="space-y-1.5">
          {order.items.map((item, i) => (
            <div key={i} className="relative">
              <div className="flex justify-between items-baseline">
                <span className="font-headline font-bold text-[10px] text-primary leading-tight">{item.quantity}x {item.name}</span>
              </div>
              {item.modifiers && (
                <div className="ml-2.5 mt-0.5 space-y-0.5">
                  {item.modifiers.map((m, mi) => (
                    <span key={mi} className="block px-1 py-0.5 bg-surface-container-highest text-on-surface-variant text-[6px] font-bold uppercase w-fit">
                      {m}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="p-1.5 mt-auto grid grid-cols-2 gap-1 bg-surface-container-low">
        <button className={cn(
          "font-black py-1.5 uppercase tracking-tighter text-[9px] active:scale-95 transition-transform",
          order.status === 'prepping' ? "bg-primary-fixed-dim text-on-primary opacity-50 cursor-not-allowed" : "bg-primary text-on-primary"
        )}>
          {order.status === 'prepping' ? 'Prepping...' : 'Prep'}
        </button>
        <button className="bg-surface-container-highest text-on-surface font-black py-1.5 uppercase tracking-tighter text-[9px] active:scale-95 transition-transform">Done</button>
      </div>
    </div>
  );
}

function SettingsScreen() {
  const staff = [
    { name: 'Marcus Thorne', email: 'm.thorne@velocitypos.com', role: 'Manager', status: 'Active', last: '2 mins ago', active: true },
    { name: 'Elena Rodriguez', email: 'e.rod@velocitypos.com', role: 'Cashier', status: 'Active', last: '14 mins ago', active: false },
    { name: 'David Chen', email: 'd.chen@velocitypos.com', role: 'Kitchen', status: 'Active', last: '1 hour ago', active: false },
    { name: 'Sarah Miller', email: 's.miller@velocitypos.com', role: 'Server', status: 'Inactive', last: '3 days ago', active: false },
  ];

  return (
    <div className="h-full p-2 gap-2 grid grid-cols-12 max-w-[1600px] mx-auto w-full overflow-hidden">
      <div className="col-span-8 flex flex-col gap-2 overflow-hidden">
        <div className="flex justify-between items-end mb-0.5">
          <div>
            <h1 className="font-headline font-extrabold text-lg tracking-tight text-on-surface">Staff & Permissions</h1>
            <p className="text-on-surface-variant text-[9px] mt-0.5">Manage system access and operational roles.</p>
          </div>
          <button className="bg-primary text-on-primary font-headline font-bold py-1 px-3 shadow-lg flex items-center gap-1 active:scale-95 transition-transform text-[9px]">
            <UserPlus className="w-3 h-3" /> ADD NEW USER
          </button>
        </div>

        <div className="bg-surface-container overflow-hidden flex flex-col border border-outline-variant/10 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-low">
                <tr>
                  <th className="px-2 py-1.5 text-[7px] font-bold uppercase tracking-widest text-outline font-headline">Name</th>
                  <th className="px-2 py-1.5 text-[7px] font-bold uppercase tracking-widest text-outline font-headline">Role</th>
                  <th className="px-2 py-1.5 text-[7px] font-bold uppercase tracking-widest text-outline font-headline">Status</th>
                  <th className="px-2 py-1.5 text-[7px] font-bold uppercase tracking-widest text-outline font-headline">Last Access</th>
                  <th className="px-2 py-1.5 text-[7px] font-bold uppercase tracking-widest text-outline font-headline">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {staff.map((s, i) => (
                  <tr key={i} className={cn("hover:bg-surface-container-high transition-colors cursor-pointer group", s.active && "bg-surface-container-high border-l-4 border-primary")}>
                    <td className="px-2 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 bg-surface-container-highest flex items-center justify-center text-primary">
                          <BadgeCheck className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <div className={cn("font-semibold text-[10px] text-on-surface", !s.active && "opacity-60")}>{s.name}</div>
                          <div className={cn("text-[7px] text-outline", !s.active && "opacity-60")}>{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-1.5">
                      <span className={cn("text-[7px] font-bold uppercase tracking-wider py-0.5 px-1", s.role === 'Manager' ? "text-primary bg-primary/10" : "text-secondary bg-secondary/10")}>
                        {s.role}
                      </span>
                    </td>
                    <td className="px-2 py-1.5">
                      <div className="flex items-center gap-1">
                        <span className={cn("w-1 h-1", s.status === 'Active' ? "bg-primary shadow-[0_0_6px_rgba(76,214,255,0.6)]" : "bg-surface-container-highest")}></span>
                        <span className={cn("text-[7px] font-medium uppercase text-on-surface", s.status === 'Inactive' && "opacity-40")}>{s.status}</span>
                      </div>
                    </td>
                    <td className="px-2 py-1.5 text-[8px] text-outline font-body">{s.last}</td>
                    <td className="px-2 py-1.5">
                      <MoreVertical className="w-3 h-3 text-outline group-hover:text-primary transition-colors" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-auto bg-surface-container-lowest p-1.5 flex justify-between items-center border-t border-outline-variant/10">
            <span className="text-[7px] text-outline font-label uppercase tracking-widest">Showing 1-4 of 24 Team Members</span>
            <div className="flex gap-1">
              <button className="w-5 h-5 flex items-center justify-center bg-surface-container-high text-on-surface hover:bg-surface-bright">
                <Terminal className="w-2.5 h-2.5 rotate-180" />
              </button>
              <button className="w-5 h-5 flex items-center justify-center bg-primary text-on-primary font-bold text-[8px]">1</button>
              <button className="w-5 h-5 flex items-center justify-center bg-surface-container-high text-on-surface hover:bg-surface-bright text-[8px]">2</button>
              <button className="w-5 h-5 flex items-center justify-center bg-surface-container-high text-on-surface hover:bg-surface-bright">
                <Terminal className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <aside className="col-span-4 flex flex-col gap-2 overflow-hidden">
        <div className="bg-surface-container flex flex-col h-full border border-outline-variant/10 shadow-2xl relative">
          <div className="p-2.5 border-b border-outline-variant/10">
            <div className="flex justify-between items-start mb-1.5">
              <span className="text-[7px] font-bold uppercase tracking-widest text-primary font-headline">Access Control</span>
              <span className="text-[6px] font-bold py-0.5 px-1 bg-surface-container-highest text-outline">ID: #4409</span>
            </div>
            <h2 className="font-headline font-extrabold text-sm text-on-surface uppercase tracking-tight">Marcus Thorne</h2>
            <p className="text-outline text-[8px] flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-2 h-2" /> Administrator Role
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
            <PermissionGroup title="Transactional Security" items={[
              { icon: <Trash2 />, label: 'Delete Orders', active: true },
              { icon: <X />, label: 'Void Paid Transactions', active: true },
              { icon: <History />, label: 'Transfer Tables/Orders', active: true },
              { icon: <BadgeCheck />, label: 'Apply Discounts', active: true },
            ]} />
            <PermissionGroup title="Management Tools" items={[
              { icon: <BarChart3 />, label: 'View Reports', active: true },
              { icon: <BadgeCheck />, label: 'Edit Inventory', active: true },
              { icon: <Settings />, label: 'Edit Menu Prices', active: true },
            ]} />
          </div>

          <div className="p-4 bg-tertiary-container/10 border-t border-tertiary-container/20">
            <div className="flex gap-2.5">
              <Info className="w-3.5 h-3.5 text-tertiary" />
              <p className="text-[9px] text-outline leading-relaxed">
                <span className="text-tertiary font-bold uppercase">Note:</span> Managers are granted override capabilities by default. Changes here will take effect upon the user's next terminal sync.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function PermissionGroup({ title, items }: { title: string, items: any[] }) {
  return (
    <div>
      <h3 className="text-[9px] font-bold text-outline uppercase tracking-widest mb-3 font-headline">{title}</h3>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center justify-between p-2.5 bg-surface-container-high border border-outline-variant/5">
            <div className="flex items-center gap-2.5">
              <div className="text-primary w-3.5 h-3.5">{item.icon}</div>
              <span className="text-[11px] font-semibold text-on-surface">{item.label}</span>
            </div>
            <div className={cn("w-8 h-4 relative cursor-pointer transition-colors", item.active ? "bg-primary" : "bg-surface-container-highest")}>
              <div className={cn("absolute top-0.5 w-3 h-3 bg-on-primary transition-all", item.active ? "left-4.5" : "left-0.5")}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PaymentModal({ total, received, onClose }: { total: number, received: string, onClose: () => void }) {
  const change = parseFloat(received) - total;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-950/80 backdrop-blur-sm px-4"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-3xl bg-surface-container-low shadow-[0_20px_40px_rgba(0,0,0,0.6)] overflow-hidden border border-outline-variant/10"
      >
        <div className="flex bg-surface-container-low border-b border-white/5">
          <button className="flex-1 py-4 px-4 text-center font-headline font-extrabold text-[10px] tracking-widest bg-surface-container-low text-primary border-b-2 border-primary">
            EFECTIVO
          </button>
          <button className="flex-1 py-4 px-4 text-center font-headline font-extrabold text-[10px] tracking-widest text-outline hover:bg-surface-container-high transition-colors">
            TARJETA
          </button>
          <button className="flex-1 py-4 px-4 text-center font-headline font-extrabold text-[10px] tracking-widest text-outline hover:bg-surface-container-high transition-colors">
            OXXO
          </button>
          <button onClick={onClose} className="px-4 flex items-center justify-center text-outline hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-2">
          <div className="grid grid-cols-3 gap-2 mb-3">
            <AmountDisplay label="TOTAL" value={`$${total.toFixed(2)}`} color="text-error" />
            <AmountDisplay label="RECIBIDO" value={`$${received}`} color="text-on-surface" active />
            <AmountDisplay label="CAMBIO" value={`$${change.toFixed(2)}`} color="text-primary" />
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-8">
              <div className="grid grid-cols-3 gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                  <KeypadBtn key={n} label={n.toString()} />
                ))}
                <button className="h-10 bg-error-container/20 text-error flex items-center justify-center text-[8px] font-headline font-bold hover:bg-error-container/30 active:scale-95 transition-all uppercase tracking-widest">Borrar</button>
                <KeypadBtn label="0" />
                <button className="h-10 bg-primary-container text-on-primary-container flex items-center justify-center text-[8px] font-headline font-bold hover:bg-primary active:scale-95 transition-all uppercase tracking-widest">Enter</button>
              </div>
            </div>

            <div className="col-span-4 flex flex-col gap-1">
              <div className="flex-1 flex flex-col gap-1">
                <span className="text-[7px] font-bold text-outline tracking-widest uppercase mb-0.5 px-1">Acceso Rápido</span>
                <QuickBill value="$100" />
                <QuickBill value="$200" />
                <QuickBill value="$500" />
              </div>
              <button className="h-12 bg-primary text-on-primary flex items-center justify-center gap-1.5 shadow-[0_4px_12px_rgba(76,214,255,0.2)] hover:bg-primary-fixed-dim transition-all active:scale-95 mt-1">
                <CheckCircle2 className="w-4 h-4 fill-current" />
                <span className="text-sm font-headline font-black uppercase tracking-tight">Pagar Ahora</span>
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 py-2 bg-surface-container-lowest flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <div className="w-1 h-1 bg-primary animate-pulse"></div>
            <span className="text-[8px] font-bold text-outline uppercase tracking-widest">Caja Lista para Transacción</span>
          </div>
          <div className="flex gap-2">
            <button className="text-[8px] font-bold text-outline uppercase tracking-widest hover:text-white transition-colors">Imprimir Ticket</button>
            <button className="text-[8px] font-bold text-outline uppercase tracking-widest hover:text-white transition-colors">Ticket Digital</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AmountDisplay({ label, value, color, active }: { label: string, value: string, color: string, active?: boolean }) {
  return (
    <div className={cn("bg-surface-container p-1.5 flex flex-col", active && "bg-surface-container-high ring-1 ring-primary/20")}>
      <span className={cn("text-[7px] font-bold tracking-widest mb-0.5", active ? "text-primary/70" : "text-outline")}>{label}</span>
      <span className={cn("text-lg font-headline font-black tracking-tighter", color)}>{value}</span>
    </div>
  );
}

function KeypadBtn({ label }: { label: string, key?: any }) {
  return (
    <button className="h-10 bg-surface-container-highest flex items-center justify-center text-base font-headline font-bold hover:bg-surface-bright active:scale-95 transition-all">
      {label}
    </button>
  );
}

function QuickBill({ value }: { value: string }) {
  return (
    <button className="h-9 bg-surface-container flex items-center justify-between px-2 hover:bg-surface-container-high transition-colors active:scale-95 border border-outline-variant/10">
      <span className="text-[8px] font-bold text-outline">Billete</span>
      <span className="text-base font-headline font-black text-on-surface">{value}</span>
    </button>
  );
}
