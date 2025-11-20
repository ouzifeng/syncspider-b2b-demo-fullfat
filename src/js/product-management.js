document.addEventListener('alpine:init', () => {
  Alpine.data('productManagement', () => ({
    // State
    products: [
      {
        id: 'PRD001',
        sku: 'PEN-BLK-100',
        name: 'Premium Ballpoint Pen - Black',
        category: 'Office Supplies',
        basePrice: 2.50,
        stock: 5420,
        supplier: 'Staples UK',
        image: 'https://via.placeholder.com/80x80/4F46E5/FFFFFF?text=Pen',
        visibleTo: ['Hugo Boss', 'Adidas UK', 'Nike Europe'],
        costCenters: ['Marketing', 'Corporate Gifts'],
        customPricing: [
          { customer: 'Hugo Boss', discount: 10 }
        ],
        volumePricing: [
          { minQty: 100, maxQty: 499, discount: 5 },
          { minQty: 500, maxQty: 999, discount: 10 },
          { minQty: 1000, maxQty: null, discount: 15 }
        ],
        // Additional fields from Excel
        minOrderQty: 100,
        maxOrderQty: 10000,
        packUOM: 'EA',
        unspscCode: '44121708',
        leadTime: 3,
        requiresApproval: false,
        quicklistAssignments: ['Hugo Boss', 'Adidas UK'],
        contractAssignments: [],
        costToServe: 0.15,
        deliveryCost: 2.50,
        criticalItem: false,
        status: 'active',
        lastSync: '2025-01-06 14:30:00'
      },
      {
        id: 'PRD002',
        sku: 'NOTE-A4-50',
        name: 'Leather Notebook A4',
        category: 'Office Supplies',
        basePrice: 15.99,
        stock: 890,
        supplier: 'Moleskine',
        image: 'https://via.placeholder.com/80x80/10B981/FFFFFF?text=Book',
        visibleTo: ['Hugo Boss', 'Nike Europe'],
        costCenters: ['Marketing', 'Events', 'Training Materials'],
        customPricing: [],
        volumePricing: [],
        minOrderQty: 10,
        maxOrderQty: 500,
        packUOM: 'EA',
        unspscCode: '44101500',
        leadTime: 5,
        requiresApproval: false,
        quicklistAssignments: ['Hugo Boss'],
        contractAssignments: ['Nike Europe'],
        costToServe: 0.50,
        deliveryCost: 3.00,
        criticalItem: false,
        status: 'active',
        lastSync: '2025-01-06 14:30:00'
      },
      {
        id: 'PRD003',
        sku: 'USB-32GB-BLK',
        name: 'USB Flash Drive 32GB',
        category: 'Technology',
        basePrice: 8.50,
        stock: 1250,
        supplier: 'SanDisk',
        image: 'https://via.placeholder.com/80x80/EF4444/FFFFFF?text=USB',
        visibleTo: ['Hugo Boss', 'Adidas UK'],
        costCenters: ['Corporate Gifts', 'Training Materials'],
        customPricing: [
          { customer: 'Adidas UK', discount: 15 }
        ],
        volumePricing: [],
        minOrderQty: 50,
        maxOrderQty: 5000,
        packUOM: 'EA',
        unspscCode: '43201826',
        leadTime: 7,
        requiresApproval: false,
        quicklistAssignments: ['Hugo Boss', 'Adidas UK'],
        contractAssignments: ['Hugo Boss'],
        costToServe: 0.25,
        deliveryCost: 1.50,
        criticalItem: false,
        status: 'active',
        lastSync: '2025-01-06 14:30:00'
      },
      {
        id: 'PRD004',
        sku: 'TSHIRT-COT-WHT-L',
        name: 'Cotton T-Shirt White - Large',
        category: 'Apparel',
        basePrice: 12.00,
        stock: 3200,
        supplier: 'Gildan',
        image: 'https://via.placeholder.com/80x80/F59E0B/FFFFFF?text=Shirt',
        visibleTo: ['Hugo Boss', 'Adidas UK', 'Nike Europe'],
        costCenters: ['Marketing', 'Events', 'Retail Operations'],
        customPricing: [
          { customer: 'Hugo Boss', discount: 20 },
          { customer: 'Nike Europe', discount: 25 }
        ],
        volumePricing: [
          { minQty: 50, maxQty: 199, discount: 8 },
          { minQty: 200, maxQty: 499, discount: 15 },
          { minQty: 500, maxQty: null, discount: 22 }
        ],
        minOrderQty: 50,
        maxOrderQty: 10000,
        packUOM: 'EA',
        unspscCode: '53101500',
        leadTime: 10,
        requiresApproval: false,
        quicklistAssignments: ['Hugo Boss', 'Nike Europe'],
        contractAssignments: ['Hugo Boss'],
        costToServe: 0.35,
        deliveryCost: 2.00,
        criticalItem: false,
        status: 'active',
        lastSync: '2025-01-06 14:30:00'
      },
      {
        id: 'PRD005',
        sku: 'BAG-TOTE-BLK',
        name: 'Canvas Tote Bag - Black',
        category: 'Bags',
        basePrice: 6.75,
        stock: 2100,
        supplier: 'BagBase',
        image: 'https://via.placeholder.com/80x80/8B5CF6/FFFFFF?text=Bag',
        visibleTo: ['Hugo Boss', 'Nike Europe'],
        costCenters: ['Marketing', 'Events'],
        customPricing: [],
        volumePricing: [],
        minOrderQty: 25,
        maxOrderQty: 2500,
        packUOM: 'EA',
        unspscCode: '53121600',
        leadTime: 5,
        requiresApproval: false,
        quicklistAssignments: ['Hugo Boss'],
        contractAssignments: [],
        costToServe: 0.20,
        deliveryCost: 1.75,
        criticalItem: false,
        status: 'active',
        lastSync: '2025-01-06 14:30:00'
      },
      {
        id: 'PRD006',
        sku: 'MUG-CER-WHT-350',
        name: 'Ceramic Mug White 350ml',
        category: 'Drinkware',
        basePrice: 4.25,
        stock: 4800,
        supplier: 'Bullet',
        image: 'https://via.placeholder.com/80x80/06B6D4/FFFFFF?text=Mug',
        visibleTo: ['Hugo Boss', 'Adidas UK', 'Nike Europe'],
        costCenters: ['Corporate Gifts', 'Events'],
        customPricing: [
          { customer: 'Hugo Boss', discount: 5 }
        ],
        volumePricing: [
          { minQty: 100, maxQty: 249, discount: 7 },
          { minQty: 250, maxQty: null, discount: 12 }
        ],
        minOrderQty: 100,
        maxOrderQty: 5000,
        packUOM: 'EA',
        unspscCode: '52151500',
        leadTime: 7,
        requiresApproval: false,
        quicklistAssignments: ['Hugo Boss', 'Adidas UK'],
        contractAssignments: ['Nike Europe'],
        costToServe: 0.18,
        deliveryCost: 3.50,
        criticalItem: false,
        status: 'active',
        lastSync: '2025-01-06 14:30:00'
      },
      {
        id: 'PRD007',
        sku: 'LANYARD-POLY-BLK',
        name: 'Polyester Lanyard - Black',
        category: 'Accessories',
        basePrice: 1.20,
        stock: 8500,
        supplier: 'UK Lanyards',
        image: 'https://via.placeholder.com/80x80/EC4899/FFFFFF?text=Lany',
        visibleTo: ['Adidas UK', 'Nike Europe'],
        costCenters: ['Events', 'Training Materials'],
        customPricing: [],
        volumePricing: [],
        minOrderQty: 250,
        maxOrderQty: 20000,
        packUOM: 'EA',
        unspscCode: '46181500',
        leadTime: 2,
        requiresApproval: false,
        quicklistAssignments: ['Adidas UK'],
        contractAssignments: ['Nike Europe'],
        costToServe: 0.05,
        deliveryCost: 1.00,
        criticalItem: false,
        status: 'active',
        lastSync: '2025-01-06 14:30:00'
      },
      {
        id: 'PRD008',
        sku: 'WATER-BTL-750',
        name: 'Stainless Steel Water Bottle 750ml',
        category: 'Drinkware',
        basePrice: 18.50,
        stock: 650,
        supplier: 'S\'well',
        image: 'https://via.placeholder.com/80x80/14B8A6/FFFFFF?text=H2O',
        visibleTo: ['Hugo Boss', 'Nike Europe'],
        costCenters: ['Corporate Gifts', 'Marketing'],
        customPricing: [
          { customer: 'Nike Europe', discount: 30 }
        ],
        volumePricing: [],
        minOrderQty: 20,
        maxOrderQty: 1000,
        packUOM: 'EA',
        unspscCode: '52151600',
        leadTime: 14,
        requiresApproval: true,
        quicklistAssignments: ['Nike Europe'],
        contractAssignments: ['Hugo Boss', 'Nike Europe'],
        costToServe: 0.75,
        deliveryCost: 4.00,
        criticalItem: true,
        status: 'active',
        lastSync: '2025-01-06 14:30:00'
      },
      {
        id: 'PRD009',
        sku: 'CAP-COT-BLK',
        name: 'Cotton Baseball Cap - Black',
        category: 'Apparel',
        basePrice: 9.99,
        stock: 1800,
        supplier: 'Beechfield',
        image: 'https://via.placeholder.com/80x80/F97316/FFFFFF?text=Cap',
        visibleTo: ['Adidas UK', 'Nike Europe'],
        costCenters: ['Marketing', 'Events'],
        customPricing: [
          { customer: 'Adidas UK', discount: 12 }
        ],
        volumePricing: [],
        minOrderQty: 30,
        maxOrderQty: 3000,
        packUOM: 'EA',
        unspscCode: '53101600',
        leadTime: 8,
        requiresApproval: false,
        quicklistAssignments: ['Adidas UK', 'Nike Europe'],
        contractAssignments: [],
        costToServe: 0.28,
        deliveryCost: 1.80,
        criticalItem: false,
        status: 'active',
        lastSync: '2025-01-06 14:30:00'
      },
      {
        id: 'PRD010',
        sku: 'BADGE-PIN-50MM',
        name: 'Button Badge 50mm',
        category: 'Accessories',
        basePrice: 0.85,
        stock: 12000,
        supplier: 'BadgeMaster',
        image: 'https://via.placeholder.com/80x80/A855F7/FFFFFF?text=Pin',
        visibleTo: ['Hugo Boss'],
        costCenters: ['Events'],
        customPricing: [],
        volumePricing: [],
        minOrderQty: 500,
        maxOrderQty: 50000,
        packUOM: 'EA',
        unspscCode: '46181700',
        leadTime: 3,
        requiresApproval: false,
        quicklistAssignments: [],
        contractAssignments: [],
        costToServe: 0.03,
        deliveryCost: 0.75,
        criticalItem: false,
        status: 'inactive',
        lastSync: '2025-01-06 14:30:00'
      }
    ],

    // Available options
    allCustomers: ['Hugo Boss', 'Adidas UK', 'Nike Europe'],
    allCostCenters: ['Menswear', 'Womenswear', 'Accessories', 'Footwear', 'Marketing', 'Events', 'Corporate Gifts', 'Retail Operations', 'Store Supplies', 'Training Materials', 'Performance', 'Lifestyle', 'Equipment', 'Apparel'],
    allCategories: ['Office Supplies', 'Technology', 'Apparel', 'Bags', 'Drinkware', 'Accessories'],

    // Filters
    searchQuery: '',
    filterCategory: 'all',
    filterCustomer: 'all',
    filterCostCenter: 'all',
    filterStatus: 'all',

    // Modals
    editProductModal: false,
    bulkImportModal: false,

    // Forms
    editingProduct: null,

    // Bulk import
    csvFile: null,
    csvFileName: '',
    importing: false,

    // Success message
    successMessage: '',

    // Computed: Filtered products
    get filteredProducts() {
      return this.products.filter(product => {
        if (this.filterCategory !== 'all' && product.category !== this.filterCategory) return false;
        if (this.filterCustomer !== 'all' && !product.visibleTo.includes(this.filterCustomer)) return false;
        if (this.filterCostCenter !== 'all' && !product.costCenters.includes(this.filterCostCenter)) return false;
        if (this.filterStatus !== 'all' && product.status !== this.filterStatus) return false;
        if (this.searchQuery) {
          const query = this.searchQuery.toLowerCase();
          return product.name.toLowerCase().includes(query) ||
                 product.sku.toLowerCase().includes(query) ||
                 product.category.toLowerCase().includes(query);
        }
        return true;
      });
    },

    // Methods
    openEditProduct(product) {
      this.editingProduct = JSON.parse(JSON.stringify(product));
      this.editProductModal = true;
    },

    saveProduct() {
      if (this.editingProduct.visibleTo.length === 0) {
        alert('Product must be visible to at least one customer');
        return;
      }
      if (this.editingProduct.costCenters.length === 0) {
        alert('Product must be assigned to at least one cost center');
        return;
      }

      const index = this.products.findIndex(p => p.id === this.editingProduct.id);
      if (index > -1) {
        this.products[index] = this.editingProduct;
      }

      this.editProductModal = false;
      this.showSuccess('Product configuration updated successfully');
    },

    toggleProductStatus(product) {
      product.status = product.status === 'active' ? 'inactive' : 'active';
      this.showSuccess('Product status updated');
    },

    toggleCustomerVisibility(customer) {
      const index = this.editingProduct.visibleTo.indexOf(customer);
      if (index > -1) {
        this.editingProduct.visibleTo.splice(index, 1);
      } else {
        this.editingProduct.visibleTo.push(customer);
      }
    },

    isCustomerVisible(customer) {
      return this.editingProduct.visibleTo.includes(customer);
    },

    toggleCostCenter(costCenter) {
      const index = this.editingProduct.costCenters.indexOf(costCenter);
      if (index > -1) {
        this.editingProduct.costCenters.splice(index, 1);
      } else {
        this.editingProduct.costCenters.push(costCenter);
      }
    },

    isCostCenterAssigned(costCenter) {
      return this.editingProduct.costCenters.includes(costCenter);
    },

    getCustomDiscount(customer) {
      const pricing = this.editingProduct.customPricing.find(p => p.customer === customer);
      return pricing ? pricing.discount : 0;
    },

    setCustomDiscount(customer, discount) {
      const index = this.editingProduct.customPricing.findIndex(p => p.customer === customer);
      if (discount > 0) {
        if (index > -1) {
          this.editingProduct.customPricing[index].discount = discount;
        } else {
          this.editingProduct.customPricing.push({ customer, discount });
        }
      } else {
        if (index > -1) {
          this.editingProduct.customPricing.splice(index, 1);
        }
      }
    },

    calculatePrice(basePrice, customer) {
      const product = this.editingProduct;
      const pricing = product.customPricing.find(p => p.customer === customer);
      if (pricing && pricing.discount > 0) {
        return (basePrice * (1 - pricing.discount / 100)).toFixed(2);
      }
      return basePrice.toFixed(2);
    },

    addVolumeTier() {
      this.editingProduct.volumePricing.push({ minQty: 0, maxQty: null, discount: 0 });
    },

    removeVolumeTier(index) {
      this.editingProduct.volumePricing.splice(index, 1);
    },

    exportCSV() {
      const csvRows = [];
      // Header with all fields
      csvRows.push('SKU,Name,Category,Base Price,Stock,Supplier,Min Order Qty,Max Order Qty,Pack UOM,UNSPSC Code,Lead Time,Visible To,Cost Centers,Custom Pricing,Volume Pricing,Quicklist Assignments,Contract Assignments,Cost to Serve,Delivery Cost,Requires Approval,Critical Item,Status');

      // Data rows
      this.filteredProducts.forEach(product => {
        const visibleTo = product.visibleTo.join(';');
        const costCenters = product.costCenters.join(';');
        const customPricing = product.customPricing.map(p => `${p.customer}:${p.discount}%`).join(';');
        const volumePricing = product.volumePricing.map(v => `${v.minQty}-${v.maxQty || '∞'}:${v.discount}%`).join(';');
        const quicklistAssignments = product.quicklistAssignments.join(';');
        const contractAssignments = product.contractAssignments.join(';');

        csvRows.push(`${product.sku},"${product.name}","${product.category}",${product.basePrice},${product.stock},"${product.supplier}",${product.minOrderQty},${product.maxOrderQty},"${product.packUOM}","${product.unspscCode}",${product.leadTime},"${visibleTo}","${costCenters}","${customPricing}","${volumePricing}","${quicklistAssignments}","${contractAssignments}",${product.costToServe},${product.deliveryCost},${product.requiresApproval},${product.criticalItem},${product.status}`);
      });

      const csvContent = csvRows.join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `product-config-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      this.showSuccess('Configuration exported to CSV');
    },

    handleFileSelect(event) {
      const file = event.target.files[0];
      if (file) {
        this.csvFile = file;
        this.csvFileName = file.name;
      }
    },

    importProducts() {
      if (!this.csvFile) {
        alert('Please select a CSV file');
        return;
      }

      this.importing = true;
      setTimeout(() => {
        // Simulate import of 2 products
        const importedProducts = [
          {
            id: 'PRD' + String(this.products.length + 1).padStart(3, '0'),
            sku: 'HOODIE-COT-GRY-M',
            name: 'Cotton Hoodie Grey - Medium',
            category: 'Apparel',
            basePrice: 28.50,
            stock: 450,
            supplier: 'Gildan',
            image: 'https://via.placeholder.com/80x80/6366F1/FFFFFF?text=Hood',
            visibleTo: ['Hugo Boss', 'Adidas UK'],
            costCenters: ['Marketing', 'Events'],
            customPricing: [],
            volumePricing: [],
            status: 'active',
            lastSync: new Date().toISOString().replace('T', ' ').substring(0, 19)
          },
          {
            id: 'PRD' + String(this.products.length + 2).padStart(3, '0'),
            sku: 'BACKPACK-POLY-BLK',
            name: 'Polyester Backpack - Black',
            category: 'Bags',
            basePrice: 24.99,
            stock: 780,
            supplier: 'BagBase',
            image: 'https://via.placeholder.com/80x80/059669/FFFFFF?text=Pack',
            visibleTo: ['Nike Europe'],
            costCenters: ['Corporate Gifts', 'Marketing'],
            customPricing: [],
            volumePricing: [],
            status: 'active',
            lastSync: new Date().toISOString().replace('T', ' ').substring(0, 19)
          }
        ];

        this.products.push(...importedProducts);
        this.importing = false;
        this.bulkImportModal = false;
        this.csvFile = null;
        this.csvFileName = '';
        this.showSuccess('2 products imported successfully');
      }, 2000);
    },

    showSuccess(message) {
      this.successMessage = message;
      setTimeout(() => { this.successMessage = ''; }, 3000);
    },

    formatDate(dateStr) {
      const date = new Date(dateStr);
      const now = new Date();
      const diffMs = now - date;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);

      if (diffMins < 60) return diffMins + 'm ago';
      if (diffHours < 24) return diffHours + 'h ago';
      return date.toLocaleDateString();
    }
  }));
});
