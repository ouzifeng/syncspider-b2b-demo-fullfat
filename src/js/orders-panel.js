document.addEventListener('alpine:init', () => {
  Alpine.data('ordersPanel', () => ({
    // State
    orders: [
      {
        id: 'ORD-2025-0342',
        orderNumber: 'ORD-2025-0342',
        account: 'Starbucks',
        customer: 'London - Oxford Street',
        buyer: 'Sarah Mitchell',
        costCenter: 'Janitorial Supplies',
        category: 'Janitorial Supplies',
        orderDate: '2025-01-05T09:30:00',
        totalValue: 2847.50,
        items: 12,
        status: 'approved',
        notes: 'Urgent delivery requested for head office cleaning supplies',
        orderItems: [
          { sku: 'CLN-001', name: 'Industrial Floor Cleaner 5L', quantity: 24, unitPrice: 12.50 },
          { sku: 'CLN-002', name: 'Multi-Surface Spray 750ml', quantity: 48, unitPrice: 4.99 },
          { sku: 'CLN-003', name: 'Microfiber Cleaning Cloths (Pack of 10)', quantity: 100, unitPrice: 8.75 },
          { sku: 'PPE-001', name: 'Disposable Gloves (Box of 100)', quantity: 50, unitPrice: 6.25 }
        ]
      },
      {
        id: 'ORD-2025-0341',
        orderNumber: 'ORD-2025-0341',
        account: 'JD Sports',
        customer: 'Birmingham - Bullring',
        buyer: 'Marcus Webb',
        costCenter: 'Stationery & Office',
        category: 'Stationery & Office',
        orderDate: '2025-01-04T14:20:00',
        totalValue: 645.30,
        items: 8,
        status: 'pending',
        notes: null,
        orderItems: [
          { sku: 'PEN-BLK-100', name: 'Premium Ballpoint Pen - Black', quantity: 200, unitPrice: 2.13 },
          { sku: 'NOTE-A4-50', name: 'Leather Notebook A4', quantity: 15, unitPrice: 15.99 },
          { sku: 'PAD-A4', name: 'A4 Writing Pad (50 sheets)', quantity: 30, unitPrice: 2.50 }
        ]
      },
      {
        id: 'ORD-2025-0338',
        orderNumber: 'ORD-2025-0338',
        account: 'Starbucks',
        customer: 'Manchester - Trafford Centre',
        buyer: 'Jennifer Clarke',
        costCenter: 'Uniform & Apparel',
        category: 'Uniform & Apparel',
        orderDate: '2025-01-02T11:15:00',
        totalValue: 1240.00,
        items: 5,
        status: 'fulfilled',
        trackingNumber: 'DPD-UK8847291045',
        carrier: 'DPD',
        estimatedDelivery: '2025-01-08',
        notes: 'Retail staff uniforms for new store opening',
        orderItems: [
          { sku: 'TSHIRT-COT-WHT-L', name: 'Cotton T-Shirt White - Large', quantity: 100, unitPrice: 9.60 },
          { sku: 'CAP-COT-BLK', name: 'Cotton Baseball Cap - Black', quantity: 50, unitPrice: 8.80 }
        ]
      },
      {
        id: 'ORD-2025-0337',
        orderNumber: 'ORD-2025-0337',
        account: 'Wasabi',
        customer: 'Amsterdam - Flagship',
        buyer: 'Jan de Vries',
        costCenter: 'Corporate Gifts',
        category: 'Corporate Gifts',
        orderDate: '2024-12-28T16:45:00',
        totalValue: 3420.00,
        items: 15,
        status: 'fulfilled',
        notes: 'Q4 client gifts - premium items',
        orderItems: [
          { sku: 'WATER-BTL-750', name: 'Stainless Steel Water Bottle 750ml', quantity: 150, unitPrice: 12.95 },
          { sku: 'BAG-TOTE-BLK', name: 'Canvas Tote Bag - Black', quantity: 200, unitPrice: 6.75 },
          { sku: 'USB-32GB-BLK', name: 'USB Flash Drive 32GB', quantity: 100, unitPrice: 7.23 }
        ]
      },
      {
        id: 'ORD-2025-0336',
        orderNumber: 'ORD-2025-0336',
        account: 'JD Sports',
        customer: 'Leeds - Trinity',
        buyer: 'Emma Richardson',
        costCenter: 'Marketing',
        category: 'Marketing Materials',
        orderDate: '2024-12-22T10:30:00',
        totalValue: 1890.75,
        items: 20,
        status: 'delivered',
        trackingNumber: 'UPS-1Z999AA10123456784',
        carrier: 'UPS',
        deliveredDate: '2024-12-28',
        notes: 'Trade show materials - booth setup',
        orderItems: [
          { sku: 'LANYARD-POLY-BLK', name: 'Polyester Lanyard - Black', quantity: 1000, unitPrice: 1.20 },
          { sku: 'BADGE-PIN-50MM', name: 'Button Badge 50mm', quantity: 750, unitPrice: 0.85 },
          { sku: 'BAG-TOTE-BLK', name: 'Canvas Tote Bag - Black', quantity: 50, unitPrice: 6.75 }
        ]
      },
      {
        id: 'ORD-2025-0335',
        orderNumber: 'ORD-2025-0335',
        account: 'Harrods',
        customer: 'Knightsbridge',
        buyer: 'Lisa Anderson',
        costCenter: 'Events',
        category: 'Events',
        orderDate: '2024-12-20T13:00:00',
        totalValue: 4250.00,
        items: 18,
        status: 'delivered',
        notes: 'Annual corporate event supplies',
        orderItems: [
          { sku: 'TSHIRT-COT-WHT-L', name: 'Cotton T-Shirt White - Large', quantity: 300, unitPrice: 9.00 },
          { sku: 'MUG-CER-WHT-350', name: 'Ceramic Mug White 350ml', quantity: 200, unitPrice: 4.04 },
          { sku: 'WATER-BTL-750', name: 'Stainless Steel Water Bottle 750ml', quantity: 100, unitPrice: 12.95 }
        ]
      },
      {
        id: 'ORD-2025-0334',
        orderNumber: 'ORD-2025-0334',
        account: 'Starbucks',
        customer: 'London - Liverpool Street',
        buyer: 'Thomas Mueller',
        costCenter: 'Retail Operations',
        category: 'Store Supplies',
        orderDate: '2024-12-18T09:45:00',
        totalValue: 3120.50,
        items: 25,
        status: 'delivered',
        notes: 'Q1 store supplies replenishment',
        orderItems: [
          { sku: 'BAG-TOTE-BLK', name: 'Canvas Tote Bag - Black', quantity: 500, unitPrice: 6.75 },
          { sku: 'LANYARD-POLY-BLK', name: 'Polyester Lanyard - Black', quantity: 300, unitPrice: 1.20 }
        ]
      },
      {
        id: 'ORD-2025-0333',
        orderNumber: 'ORD-2025-0333',
        account: 'JD Sports',
        customer: 'Manchester - Arndale',
        buyer: 'David Thompson',
        costCenter: 'Training Materials',
        category: 'Training',
        orderDate: '2024-12-15T15:20:00',
        totalValue: 890.25,
        items: 10,
        status: 'delivered',
        notes: 'New employee onboarding materials',
        orderItems: [
          { sku: 'NOTE-A4-50', name: 'Leather Notebook A4', quantity: 30, unitPrice: 15.99 },
          { sku: 'PEN-BLK-100', name: 'Premium Ballpoint Pen - Black', quantity: 100, unitPrice: 2.25 },
          { sku: 'USB-32GB-BLK', name: 'USB Flash Drive 32GB', quantity: 30, unitPrice: 7.23 }
        ]
      },
      {
        id: 'ORD-2025-0332',
        orderNumber: 'ORD-2025-0332',
        account: 'Harrods',
        customer: 'Knightsbridge',
        buyer: 'Sophie Martin',
        costCenter: 'Corporate Gifts',
        category: 'Corporate Gifts',
        orderDate: '2024-12-10T11:30:00',
        totalValue: 2675.00,
        items: 12,
        status: 'delivered',
        notes: 'Executive team gifts',
        orderItems: [
          { sku: 'WATER-BTL-750', name: 'Stainless Steel Water Bottle 750ml', quantity: 80, unitPrice: 12.95 },
          { sku: 'NOTE-A4-50', name: 'Leather Notebook A4', quantity: 80, unitPrice: 15.99 },
          { sku: 'PEN-BLK-100', name: 'Premium Ballpoint Pen - Black', quantity: 160, unitPrice: 2.50 }
        ]
      },
      {
        id: 'ORD-2025-0331',
        orderNumber: 'ORD-2025-0331',
        account: 'Starbucks',
        customer: 'Edinburgh - Princes Street',
        buyer: 'Rachel Green',
        costCenter: 'Marketing',
        category: 'Marketing Materials',
        orderDate: '2024-12-08T14:00:00',
        totalValue: 5420.80,
        items: 30,
        status: 'delivered',
        notes: 'Spring campaign merchandise',
        orderItems: [
          { sku: 'TSHIRT-COT-WHT-L', name: 'Cotton T-Shirt White - Large', quantity: 400, unitPrice: 9.60 },
          { sku: 'CAP-COT-BLK', name: 'Cotton Baseball Cap - Black', quantity: 200, unitPrice: 8.80 },
          { sku: 'BAG-TOTE-BLK', name: 'Canvas Tote Bag - Black', quantity: 300, unitPrice: 6.75 }
        ]
      },
      {
        id: 'ORD-2025-0330',
        orderNumber: 'ORD-2025-0330',
        account: 'JD Sports',
        customer: 'Glasgow - Buchanan Street',
        buyer: 'Michael Brown',
        costCenter: 'Events',
        category: 'Events',
        orderDate: '2024-12-05T10:15:00',
        totalValue: 1245.60,
        items: 8,
        status: 'cancelled',
        notes: 'Event cancelled - order no longer required',
        orderItems: [
          { sku: 'MUG-CER-WHT-350', name: 'Ceramic Mug White 350ml', quantity: 150, unitPrice: 4.04 },
          { sku: 'LANYARD-POLY-BLK', name: 'Polyester Lanyard - Black', quantity: 200, unitPrice: 1.20 }
        ]
      },
      {
        id: 'ORD-2025-0329',
        orderNumber: 'ORD-2025-0329',
        account: 'Harrods',
        customer: 'Knightsbridge',
        buyer: 'Anna Schmidt',
        costCenter: 'Retail Operations',
        category: 'Store Supplies',
        orderDate: '2024-12-01T09:00:00',
        totalValue: 7850.00,
        items: 35,
        status: 'delivered',
        notes: 'Multi-store replenishment order',
        orderItems: [
          { sku: 'BAG-TOTE-BLK', name: 'Canvas Tote Bag - Black', quantity: 1000, unitPrice: 6.75 },
          { sku: 'LANYARD-POLY-BLK', name: 'Polyester Lanyard - Black', quantity: 500, unitPrice: 1.20 },
          { sku: 'BADGE-PIN-50MM', name: 'Button Badge 50mm', quantity: 800, unitPrice: 0.85 }
        ]
      },
      {
        id: 'ORD-2025-0328',
        orderNumber: 'ORD-2025-0328',
        account: 'Starbucks',
        customer: 'Bristol - Cabot Circus',
        buyer: 'Peter Johnson',
        costCenter: 'Corporate Gifts',
        category: 'Corporate Gifts',
        orderDate: '2024-11-28T16:30:00',
        totalValue: 3290.00,
        items: 15,
        status: 'delivered',
        notes: 'Holiday client appreciation gifts',
        orderItems: [
          { sku: 'WATER-BTL-750', name: 'Stainless Steel Water Bottle 750ml', quantity: 100, unitPrice: 18.50 },
          { sku: 'NOTE-A4-50', name: 'Leather Notebook A4', quantity: 100, unitPrice: 15.99 }
        ]
      },
      {
        id: 'ORD-2025-0327',
        orderNumber: 'ORD-2025-0327',
        account: 'JD Sports',
        customer: 'Newcastle - Eldon Square',
        buyer: 'Claire Wilson',
        costCenter: 'Stationery & Office',
        category: 'Stationery & Office',
        orderDate: '2024-11-25T13:45:00',
        totalValue: 1120.40,
        items: 18,
        status: 'delivered',
        notes: 'Monthly office supplies order',
        orderItems: [
          { sku: 'PEN-BLK-100', name: 'Premium Ballpoint Pen - Black', quantity: 300, unitPrice: 2.13 },
          { sku: 'NOTE-A4-50', name: 'Leather Notebook A4', quantity: 25, unitPrice: 15.99 },
          { sku: 'USB-32GB-BLK', name: 'USB Flash Drive 32GB', quantity: 40, unitPrice: 7.23 }
        ]
      },
      {
        id: 'ORD-2025-0326',
        orderNumber: 'ORD-2025-0326',
        account: 'Harrods',
        customer: 'Knightsbridge',
        buyer: 'Carlos Rodriguez',
        costCenter: 'Marketing',
        category: 'Marketing Materials',
        orderDate: '2024-11-20T11:00:00',
        totalValue: 6720.50,
        items: 28,
        status: 'delivered',
        notes: 'Regional marketing campaign materials',
        orderItems: [
          { sku: 'TSHIRT-COT-WHT-L', name: 'Cotton T-Shirt White - Large', quantity: 500, unitPrice: 9.00 },
          { sku: 'CAP-COT-BLK', name: 'Cotton Baseball Cap - Black', quantity: 250, unitPrice: 8.79 },
          { sku: 'WATER-BTL-750', name: 'Stainless Steel Water Bottle 750ml', quantity: 150, unitPrice: 12.95 }
        ]
      }
    ],

    // Available options
    allAccounts: ['Starbucks', 'JD Sports', 'Harrods', 'Wasabi', 'Schuh'],

    // Filters
    searchQuery: '',
    filterAccount: 'all',
    filterStatus: 'all',
    filterDateRange: 'all',

    // Modals
    orderDetailsModal: false,
    selectedOrder: null,

    // Tracking input
    trackingInput: '',
    carrierInput: '',
    showTrackingForm: false,

    // Success message
    successMessage: '',

    // Computed: Filtered orders
    get filteredOrders() {
      return this.orders.filter(order => {
        if (this.filterAccount !== 'all' && order.account !== this.filterAccount) return false;
        if (this.filterStatus !== 'all' && order.status !== this.filterStatus) return false;

        if (this.filterDateRange !== 'all') {
          const orderDate = new Date(order.orderDate);
          const now = new Date();
          const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

          if (this.filterDateRange === 'today') {
            if (orderDate < today) return false;
          } else if (this.filterDateRange === 'week') {
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            if (orderDate < weekAgo) return false;
          } else if (this.filterDateRange === 'month') {
            const monthAgo = new Date(today);
            monthAgo.setMonth(monthAgo.getMonth() - 1);
            if (orderDate < monthAgo) return false;
          } else if (this.filterDateRange === 'quarter') {
            const quarterAgo = new Date(today);
            quarterAgo.setMonth(quarterAgo.getMonth() - 3);
            if (orderDate < quarterAgo) return false;
          }
        }

        if (this.searchQuery) {
          const query = this.searchQuery.toLowerCase();
          return order.orderNumber.toLowerCase().includes(query) ||
                 order.customer.toLowerCase().includes(query) ||
                 order.buyer.toLowerCase().includes(query) ||
                 order.category.toLowerCase().includes(query) ||
                 order.id.toLowerCase().includes(query);
        }
        return true;
      });
    },

    // Methods
    viewOrderDetails(order) {
      this.selectedOrder = order;
      this.orderDetailsModal = true;
    },

    getStatusLabel(status) {
      const labels = {
        'pending': 'Pending Approval',
        'approved': 'Approved',
        'processing': 'Processing',
        'fulfilled': 'Fulfilled',
        'delivered': 'Delivered',
        'cancelled': 'Cancelled'
      };
      return labels[status] || status;
    },

    updateOrderStatus(order, newStatus) {
      order.status = newStatus;
      this.showSuccess(`Order ${order.orderNumber} status updated to ${this.getStatusLabel(newStatus)}`);
    },

    openTrackingForm(order) {
      this.trackingInput = order.trackingNumber || '';
      this.carrierInput = order.carrier || '';
      this.showTrackingForm = true;
    },

    saveTracking(order) {
      order.trackingNumber = this.trackingInput;
      order.carrier = this.carrierInput;
      this.showTrackingForm = false;
      this.showSuccess(`Tracking info updated for ${order.orderNumber}`);
    },

    getOrderItems(order) {
      return order.orderItems || [];
    },

    exportOrders() {
      const csvRows = [];
      // Header
      csvRows.push('Order Number,Customer,Buyer,Cost Center,Category,Order Date,Total Value,Items,Status,Notes');

      // Data rows
      this.filteredOrders.forEach(order => {
        const orderDate = new Date(order.orderDate).toLocaleDateString();
        const notes = (order.notes || '').replace(/"/g, '""');
        csvRows.push(`${order.orderNumber},"${order.customer}","${order.buyer}","${order.costCenter}","${order.category}",${orderDate},${order.totalValue},${order.items},${order.status},"${notes}"`);
      });

      const csvContent = csvRows.join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `orders-export-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      this.showSuccess('Orders exported to CSV');
    },

    showSuccess(message) {
      this.successMessage = message;
      setTimeout(() => { this.successMessage = ''; }, 3000);
    },

    formatDate(dateStr) {
      const date = new Date(dateStr);
      const now = new Date();
      const diffMs = now - date;
      const diffDays = Math.floor(diffMs / 86400000);
      const diffHours = Math.floor(diffMs / 3600000);

      if (diffHours < 24) {
        if (diffHours < 1) return 'Just now';
        return diffHours + 'h ago';
      }
      if (diffDays < 7) return diffDays + 'd ago';
      return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    }
  }));
});
