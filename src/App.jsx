import React, { useState, useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import {
  LayoutDashboard,
  PieChart,
  CreditCard,
  FileText,
  RefreshCw,
  Layers,
  MessageSquare,
  Settings,
  HelpCircle,
  LogOut,
  Search,
  Bell,
  Share2,
  MoreHorizontal,
  ArrowUpRight,
  ArrowRight,
  Plus,
  Calendar,
  Filter,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";
import Table from "./Table";


const AnimatedCounter = ({ value, prefix = "", suffix = "", decimals = 0 }) => {
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 10 });
  const display = useTransform(
    spring,
    (current) =>
      `${prefix}${current.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${suffix}`,
  );

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span>{display}</motion.span>;
};


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(15px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: "easeOut" },
  },
};



const SidebarItem = ({ icon: Icon, label, active, count }) => (
  <motion.div
    className={`flex items-center justify-between px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 group hover:translate-x-1 ${
      active
        ? "bg-linear-to-r border border-neutral-800 from-white/30 via-white/30 to-transparent text-white "
        : "text-zinc-500 hover:text-white hover:bg-white/5"
    }`}
  >
    <div className="flex items-center gap-3">
      <Icon size={20} className={active ? "text-zinc-300" : ""} />
      <span className="text-sm text-white/60 ">{label}</span>
    </div>
    {count && (
      <span className="bg-zinc-300  text-xs px-2 py-0.5 rounded-full text-zinc-800 ">
        {count}
      </span>
    )}
  </motion.div>
);

const StatCard = ({ title, sub, numericValue, percent, isPrimary, trend }) => (
  <motion.div
    variants={itemVariants}
    whileHover={{ scale: 1.02 }}
    className={`relative overflow-hidden  rounded-2xl flex flex-col justify-between h-[180px] shadow-[0_10px_30px_rgba(0,0,0,0.3)] ${
      isPrimary
        ? "bg-[#fc4e14] text-white shadow-[#FF4D00]/20"
        : "bg-linear-to-tr from-[#131313] to-[#3a3a3a] border border-white/5"
    }`}
  >
    {/* Midnight Radial Glow Background */}
    <div
      className="absolute inset-0 z-0 blur-[30px]"
      style={{
        background: `
          radial-gradient(circle at 50% 50%, 
            rgba(226, 232, 240, 0.2) 0%, 
            rgba(226, 232, 240, 0.25) 25%, 
            rgba(226, 232, 240, 0.05) 35%, 
            transparent 50%
          )
        `,
      }}
    />

    <div className="flex p-6 justify-between items-start">
      <div className="flex gap-3 items-center">
        <div
          className={`p-2 rounded-lg ${isPrimary ? "bg-white/20" : "bg-green-100/10 "}`}
        >
          <CreditCard
            size={20}
            className={isPrimary ? "text-white" : "text-zinc-400"}
          />
        </div>
        <div>
          <h3
            className={`font-semibold text-lg ${isPrimary ? "text-white" : "text-white"}`}
          >
            {title}
          </h3>
          <p
            className={`text-xs ${isPrimary ? "text-white/80" : "text-zinc-500"}`}
          >
            {sub}
          </p>
        </div>
      </div>
      <MoreHorizontal
        size={20}
        className={isPrimary ? "text-white/70" : "text-zinc-600"}
      />
    </div>

    <div>
      <div className="flex items-center gap-3 mb-1 ml-6">
        <h2 className="text-3xl tracking-tight">
          <AnimatedCounter value={numericValue} prefix="$" decimals={2} />
        </h2>
        <span
          className={`text-xs  px-2 py-1 rounded-full flex items-center gap-1 ${
            isPrimary ? "bg-white text-black" : "bg-green-100/10 text-[#fc4e14]"
          }`}
        >
          {trend === "up" && <ArrowUpRight size={12} />}
          {percent}
        </span>
      </div>

      <div
        className={`flex h-10  px-6 items-center bg-linear-to-r from-transparent via-white/10  to-white/50 w-full justify-between mt-3  ${isPrimary ? "text-white" : "text-zinc-400"}`}
      >
        <span className="text-sm font-medium ">
          {isPrimary ? "See details" : "View summary"}
        </span>
        <ArrowRight size={16} />
      </div>
    </div>

    {isPrimary && (
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full pointer-events-none" />
    )}
  </motion.div>
);

const WalletCard = ({ currency, flag, amountValue, limit, active }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className={`p-4 rounded-xl border flex flex-col justify-between min-h-[140px] relative overflow-hidden ${
      active
        ? "bg-linear-to-tr from-[#131313] to-[#2f2e2e] border-zinc-700/50"
        : "bg-linear-to-tr from-[#131313] to-[#2f2e2e] border-zinc-700/50"
    }`}
  >
    <div className="flex justify-between items-start mb-4">
      <div className="flex items-center gap-2">
        <span className="text-xl">{flag}</span>
        <span className="font-semibold text-zinc-300">{currency}</span>
      </div>
      <MoreHorizontal size={16} className="text-zinc-600" />
    </div>
    <div>
      <h4 className="text-xl text-white mb-1">
        <AnimatedCounter
          value={amountValue}
          prefix={currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$"}
          decimals={2}
        />
      </h4>
      <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2">
        Limit: {limit}
      </p>
      <div
        className={`inline-block text-[10px] px-2 py-0.5 rounded border ${
          active
            ? "text-[#FF4D00] border-[#FF4D00]/30 bg-[#FF4D00]/5"
            : "text-zinc-500 border-zinc-700"
        }`}
      >
        {active ? "Active" : "Inactive"}
      </div>
    </div>
  </motion.div>
);

const ChartBar = ({ height, label, active }) => (
  <div className="flex flex-col items-center gap-3 flex-1 h-full justify-end group overflow-hidden">
    {active && (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute right-42 bottom-[75%] bg-linear-to-tr from-[#181818] to-[#3a3a3a] backdrop-blur-md border border-zinc-700 p-3 rounded-lg shadow-xl z-20 mb-2 w-40 pointer-events-none"
      >
        <div className="text-[10px] text-zinc-400 mb-1">July 23, 2026</div>
        <div className="flex justify-between text-xs mb-1">
          <span className="text-zinc-300">Cashflow</span>
          <span className=" text-white">
            <AnimatedCounter value={33847} prefix="$" decimals={2} />
          </span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-zinc-300">Inflow</span>
          <span className=" text-white">
            <AnimatedCounter value={-7456} prefix="$" decimals={2} />
          </span>
        </div>
      </motion.div>
    )}

    <motion.div
      initial={{ height: 0 }}
      animate={{ height: `${height}%` }}
      transition={{ duration: 2,delay:0.4, ease: "circOut" }}
      className={`w-full rounded-t-lg relative group-hover:opacity-80 transition-opacity ${
        active
          ? "bg-linear-to-t  from-white/90 via-[#ff4d00] to-[#ff4d00] shadow-[0_0_20px_rgba(255,77,0,0.3)]"
          : "bg-gradient-to-t  from-transparent via-white/5 to-white/20"
      }`}
    >
      {active && (
        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#ff4d00]  rounded-full border-2 border-white " />
      )}
      {active && (
        <div className="absolute h-[calc(100%-8px)] top-2 w-px border border-dotted  left-1/2 -translate-x-1/2 bg-[#ff4d00] border-white " />
      )}
    </motion.div>
    <span className="text-xs text-zinc-500 font-medium">{label}</span>
  </div>
);

// --- Main Dashboard Layout ---

export default function FintrixityDashboard() {
  return (
    <div className="flex h-screen bg-[#0B0C0E] text-zinc-300 font-inter overflow-hidden selection:bg-[#FF4D00]/30">
      {/* --- Sidebar --- */}
      <motion.aside
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-64 flex flex-col  bg-black py-6 px-4 shrink-0 z-20"
      >
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-[#FF4D00] flex items-center justify-center text-white  text-xl skew-x-[-10deg]">
            <span className="skew-x-[10deg]">F</span>
          </div>
          <span className="text-xl  text-white tracking-tight">Fintrixity</span>
        </div>

        <div className="relative mb-6">
          <Search
            className="absolute left-3 top-2.5 text-zinc-300 "
            size={16}
          />
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-white/20 border border-zinc-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-zinc-600 transition-colors"
          />
          <div className="absolute right-3 top-2.5 text-xs text-zinc-300 border border-zinc-700 px-1 rounded">
            ⌘ K
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active={true} />
          <SidebarItem icon={PieChart} label="Analytics" count={20} />
          <SidebarItem icon={CreditCard} label="Transactions" />
          <SidebarItem icon={FileText} label="Invoices" />

          <div className="pt-6 pb-2 px-4 text-xs font-semibold text-zinc-600 uppercase tracking-wider">
            Features
          </div>
          <SidebarItem icon={RefreshCw} label="Recurring" count={16} />
          <SidebarItem icon={Layers} label="Subscriptions" />
          <SidebarItem icon={MessageSquare} label="Feedback" />
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mt-6 p-4 rounded-xl bg-linear-to-br from-zinc-800 to-zinc-900 border border-zinc-700/50 relative overflow-hidden"
        >
          <div className="relative z-10">
            <h4 className="text-white font-semibold flex items-center gap-2">
              Upgrade Pro! <span className="text-lg">👑</span>
            </h4>
            <p className="text-xs text-zinc-400 mt-1 mb-4 leading-relaxed">
              Higher productivity with better organization
            </p>
            <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="bg-linear-to-r from-[#FF4D00] to-[#FF6A1A] text-white text-xs  px-3 py-1.5 rounded-lg shadow-lg shadow-orange-500/20"
              >
                Upgrade
              </motion.button>
              <button className="text-zinc-300 text-xs font-medium px-2 py-1.5 hover:text-white">
                Learn more
              </button>
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#FF6A1A]/70 blur-2xl rounded-full" />
        </motion.div>
      </motion.aside>

      {/* --- Main Content --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-black">
        <header className="h-16 flex items-center justify-between px-8 py- shrink-0">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <div className="p-1 rounded bg-zinc-800/50 hover:bg-zinc-800 cursor-pointer">
              <ArrowRight size={14} className="rotate-180" />
            </div>
            <span>Fintrixity</span>
            <span className="text-zinc-700">/</span>
            <span className="text-white font-medium">Dashboard</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[HelpCircle, MessageSquare, Bell].map((Icon, i) => (
                <motion.button
                  key={i}
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(255,255,255,0.1)",
                  }}
                  className="p-2 rounded-full text-zinc-400 transition-colors"
                >
                  <Icon size={18} />
                </motion.button>
              ))}
              <div className="w-8 h-8 rounded-full bg-zinc-700 ml-2 overflow-hidden border border-zinc-600">
                <img
                  src="https://images.unsplash.com/photo-1653994455748-4b186b6b4e6e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="bg-[#FF4D00] hover:bg-[#FF6A1A] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors shadow-[0_4px_14px_rgba(255,77,0,0.4)]"
            >
              Share <Share2 size={14} />
            </motion.button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 pt-5 rounded-tl-2xl bg-linear-to-b from-[#181818] via-neutral-900 to-[#181818]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-7xl mx-auto space-y-6"
          >
            <div className="flex justify-between  items-end mb-4">
              <motion.div variants={itemVariants}>
                <h1 className="text-2xl  text-white mb-1">Overview</h1>
                <p className="text-zinc-500 text-sm">
                  Here is the summary of overall data
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="flex gap-2">
                <button className="flex items-center gap-2 bg-zinc-800 text-zinc-300 text-sm px-4 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 transition-colors">
                  This Month <ChevronDown size={14} />
                </button>
                <button className="flex items-center gap-2 bg-zinc-800/50 text-zinc-400 text-sm px-4 py-2 rounded-lg border border-zinc-700/50 hover:bg-zinc-800 transition-colors">
                  <RefreshCw size={14} /> Reset Data
                </button>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="My balance"
                sub="Wallet Overview & Spending"
                numericValue={28520.3}
                percent="1.5%"
                trend="up"
                isPrimary={true}
              />
              <StatCard
                title="Savings account"
                sub="Steady Growth Savings"
                numericValue={24800.45}
                percent="3.2%"
                trend="up"
              />
              <StatCard
                title="Investment portfolio"
                sub="Track Your Wealth Growth"
                numericValue={70120.78}
                percent="4.7%"
                trend="up"
              />
            </div>

            <div className="grid grid-cols-12 gap-6 h-[380px]">
              <motion.div
                variants={itemVariants}
                className="col-span-5 flex flex-col h-full bg-black/10 rounded-2xl p-6 border border-white/5 relative"
              >
                <div
                  className="absolute inset-0 z-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(226, 232, 240, 0.15), transparent 70%)",
                  }}
                />
                <div className="flex relative z-5 justify-between items-center mb-6">
                  <div>
                    <h3 className="text-white font-semibold">My Wallet</h3>
                    <p className="text-xs text-zinc-500 mt-1">
                      Today 1 USD = 122.20 BDT
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#FF4D00] text-zinc-200 text-xs  px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg shadow-orange-500/20"
                  >
                    <Plus size={14} /> Add New
                  </motion.button>
                </div>

                <div className="grid grid-cols-2 gap-4 flex-1">
                  <WalletCard
                    currency="USD"
                    flag="🇺🇸"
                    amountValue={24678.0}
                    limit="$10k a month"
                    active={true}
                  />
                  <WalletCard
                    currency="EUR"
                    flag="🇩🇪"
                    amountValue={28345.0}
                    limit="€8k a month"
                    active={true}
                  />
                  <WalletCard
                    currency="AUD"
                    flag="🇦🇺"
                    amountValue={20517.52}
                    limit="$10k a month"
                    active={true}
                  />
                  <WalletCard
                    currency="GBP"
                    flag="🇬🇧"
                    amountValue={25000.0}
                    limit="£7.5k a month"
                    active={false}
                  />
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="col-span-7 bg-[#202020] rounded-2xl p-6 border border-white/5 flex flex-col relative"
              >
                <div
                  className="absolute inset-0 -top-30 z-0 blur-[50px]"
                  style={{
                    background: `
                      radial-gradient(circle at 50% 50%, 
                        rgba(226, 232, 240, 0.2) 0%, 
                        rgba(226, 232, 240, 0.25) 25%, 
                        rgba(226, 232, 240, 0.05) 35%, 
                        transparent 50%
                      )
                    `,
                  }}
                />
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div>
                    <span className="text-sm text-zinc-400">Cash Flow</span>
                    <h2 className="text-3xl text-white mt-1">
                      <AnimatedCounter
                        value={540323.45}
                        prefix="$"
                        decimals={2}
                      />
                    </h2>
                  </div>
                  <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
                    <button className="text-xs px-3 py-1 rounded-full text-black bg-white">
                      Monthly
                    </button>
                    <button className="text-xs px-3 py-1 rounded bg-[#FF4D00] text-white rounded-full shadow-md">
                      Yearly
                    </button>
                  </div>
                </div>

                <div className="flex-1 flex items-end gap-2 relative pl-8 pb-6">
                  <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[10px] text-zinc-500 py-2">
                    <span>50k</span>
                    <span>40k</span>
                    <span>30k</span>
                    <span>20k</span>
                    <span>10k</span>
                    <span>0k</span>
                  </div>

                  {[
                    { h: 30, l: "Jan" },
                    { h: 45, l: "Feb" },
                    { h: 75, l: "Mar", active: true },
                    { h: 60, l: "Apr" },
                    { h: 40, l: "May" },
                    { h: 55, l: "Jun" },
                    { h: 35, l: "Jul" },
                  ].map((d, i) => (
                    <ChartBar
                      key={i}
                      height={d.h}
                      label={d.l}
                      active={d.active}
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            <Table />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
