import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, CreditCard, Package, ShoppingCart, Laptop, Zap, Globe, DollarSign, TrendingUp } from 'lucide-react';

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const activities = [
  {
    id: 1,
    name: "Software License",
    orderId: "INV_000076",
    date: "17 Apr, 2026",
    time: "03:45 PM",
    price: "$25,500",
    status: "Completed",
    statusColor: "green",
    icon: "adobe",
    iconBg: "bg-white",
    iconColor: "text-red-600"
  },
  {
    id: 2,
    name: "Tax Refund",
    orderId: "INV_000077",
    date: "18 Apr, 2026",
    time: "11:20 AM",
    price: "$1,200",
    status: "Pending",
    statusColor: "yellow",
    icon: "CreditCard",
    iconBg: "bg-blue-500",
    iconColor: "text-white"
  },
  {
    id: 3,
    name: "E-commerce Purchase",
    orderId: "INV_000078",
    date: "18 Apr, 2026",
    time: "02:15 PM",
    price: "$450",
    status: "Completed",
    statusColor: "green",
    icon: "ShoppingCart",
    iconBg: "bg-purple-500",
    iconColor: "text-white"
  },
  {
    id: 4,
    name: "Cloud Services",
    orderId: "INV_000079",
    date: "19 Apr, 2026",
    time: "09:30 AM",
    price: "$890",
    status: "Pending",
    statusColor: "yellow",
    icon: "Globe",
    iconBg: "bg-cyan-500",
    iconColor: "text-white"
  },
  {
    id: 5,
    name: "Hardware Equipment",
    orderId: "INV_000080",
    date: "19 Apr, 2026",
    time: "04:50 PM",
    price: "$3,200",
    status: "Completed",
    statusColor: "green",
    icon: "Laptop",
    iconBg: "bg-slate-500",
    iconColor: "text-white"
  },
  {
    id: 6,
    name: "Subscription Renewal",
    orderId: "INV_000081",
    date: "20 Apr, 2026",
    time: "08:00 AM",
    price: "$99",
    status: "Failed",
    statusColor: "red",
    icon: "Zap",
    iconBg: "bg-orange-500",
    iconColor: "text-white"
  },
  {
    id: 7,
    name: "Package Delivery",
    orderId: "INV_000082",
    date: "20 Apr, 2026",
    time: "01:25 PM",
    price: "$175",
    status: "Completed",
    statusColor: "green",
    icon: "Package",
    iconBg: "bg-amber-500",
    iconColor: "text-white"
  },
  {
    id: 8,
    name: "Consulting Services",
    orderId: "INV_000083",
    date: "21 Apr, 2026",
    time: "10:15 AM",
    price: "$5,800",
    status: "Pending",
    statusColor: "yellow",
    icon: "DollarSign",
    iconBg: "bg-emerald-500",
    iconColor: "text-white"
  },
  
];

const getIcon = (iconName, iconColor) => {
  const iconProps = { size: 16, className: iconColor };
  
  if (iconName === "adobe") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-red-600">
        <path d="M15.1 2H24v20L15.1 2zM8.9 2H0v20L8.9 2zM12 9.4L17.6 22h-3.8l-1.6-4H8.1l-1.6 4H2.4L12 9.4z"/>
      </svg>
    );
  }
  
  const icons = {
    CreditCard: <CreditCard {...iconProps} />,
    ShoppingCart: <ShoppingCart {...iconProps} />,
    Globe: <Globe {...iconProps} />,
    Laptop: <Laptop {...iconProps} />,
    Zap: <Zap {...iconProps} />,
    Package: <Package {...iconProps} />,
    DollarSign: <DollarSign {...iconProps} />,
    TrendingUp: <TrendingUp {...iconProps} />
  };
  
  return icons[iconName] || <CreditCard {...iconProps} />;
};

const getStatusColor = (color) => {
  const colors = {
    green: {
      bg: "bg-green-500/10",
      text: "text-green-500",
      border: "border-green-500/20",
      dot: "bg-green-500"
    },
    yellow: {
      bg: "bg-yellow-500/10",
      text: "text-yellow-500",
      border: "border-yellow-500/20",
      dot: "bg-yellow-500"
    },
    red: {
      bg: "bg-red-500/10",
      text: "text-red-500",
      border: "border-red-500/20",
      dot: "bg-red-500"
    }
  };
  
  return colors[color] || colors.green;
};

export default function Table() {
  return (
    <div className="h-fit  ">
      <motion.div 
        variants={itemVariants} 
        initial="hidden"
        animate="visible"
        className="bg-black/5 mt-22 rounded-2xl relative border border-white/5 p-6 "
      >
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(226, 232, 240, 0.15), transparent 70%)",
          }}
        />
        
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Recent Activities</h3>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-zinc-500" size={14} />
                <input 
                  type="text" 
                  placeholder="Search" 
                  className="bg-zinc-900 border border-zinc-800 rounded-lg py-2 pl-9 pr-4 text-xs w-64 focus:border-zinc-600 focus:outline-none"
                />
              </div>
              <button className="flex items-center gap-2 px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-zinc-400 hover:text-white">
                <Filter size={14} /> Filter
              </button>
            </div>
          </div>

          <div className="w-full">
            <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-zinc-900/50 rounded-lg text-xs font-medium text-zinc-500 mb-2">
              <div className="col-span-4 pl-8">Activity</div>
              <div className="col-span-2">Order ID</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-2">Time</div>
              <div className="col-span-1">Price</div>
              <div className="col-span-1">Status</div>
            </div>

            {activities.map((activity, index) => {
              const statusColors = getStatusColor(activity.statusColor);
              
              return (
                <motion.div 
                  key={activity.id}
                  initial={{ opacity: 0, x: -15, filter: "blur(30px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.2 + (index * 0.05) }}
                  
                  className={`grid grid-cols-12 gap-4 px-4 py-4 items-center hover:bg-white/5 rounded-lg transition-colors ${
                    index < activities.length - 1 ? 'border-b border-zinc-800/50' : ''
                  }`}
                >
                  <div className="col-span-4 flex items-center gap-4">
                    <div className="w-5 h-5 rounded border border-zinc-700 flex items-center justify-center cursor-pointer"></div>
                    <div className={`w-8 h-8 rounded ${activity.iconBg} flex items-center justify-center text-xs shadow-md`}>
                      {getIcon(activity.icon, activity.iconColor)}
                    </div>
                    <span className="text-sm font-medium text-white">{activity.name}</span>
                  </div>
                  <div className="col-span-2 text-sm text-zinc-400">{activity.orderId}</div>
                  <div className="col-span-2 text-sm text-zinc-400">{activity.date}</div>
                  <div className="col-span-2 text-sm text-zinc-400">{activity.time}</div>
                  <div className="col-span-1 text-sm font-semibold text-white">{activity.price}</div>
                  <div className="col-span-1">
                    <span className={`flex items-center gap-1 text-[10px] ${statusColors.bg} ${statusColors.text} px-2 py-1 rounded-full border ${statusColors.border} w-fit`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${statusColors.dot}`}></div>
                      {activity.status}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}