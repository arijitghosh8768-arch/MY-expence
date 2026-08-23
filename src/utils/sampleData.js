// Pre-populated sample data matching user specific requests (phone, google, gr&one, exp, Lu+Di)
export const SAMPLE_DATASETS = [
  {
    name: "Everyday Expenses (With Special Columns)",
    description: "Contains phone, google, gr&one, exp, Lu+Di columns",
    sheets: {
      "August 2026": [
        { Date: "2026-08-01", Category: "Utility", exp: 1200, phone: 499, google: 150, "gr&one": 800, "Lu+Di": 350, Notes: "Monthly phone & grocery" },
        { Date: "2026-08-02", Category: "Food & Dining", exp: 850, phone: 0, google: 0, "gr&one": 250, "Lu+Di": 600, Notes: "Weekend Lunch & Dinner" },
        { Date: "2026-08-05", Category: "Groceries", exp: 2400, phone: 0, google: 0, "gr&one": 2400, "Lu+Di": 0, Notes: "Supermarket restocking" },
        { Date: "2026-08-08", Category: "Subscriptons", exp: 650, phone: 0, google: 650, "gr&one": 0, "Lu+Di": 0, Notes: "Google One & Drive" },
        { Date: "2026-08-10", Category: "Food & Dining", exp: 1100, phone: 0, google: 0, "gr&one": 0, "Lu+Di": 1100, Notes: "Team Lunch" },
        { Date: "2026-08-12", Category: "Electronics", exp: 5400, phone: 5400, google: 0, "gr&one": 0, "Lu+Di": 0, Notes: "New Phone Accessories" },
        { Date: "2026-08-15", Category: "Groceries", exp: 1850, phone: 0, google: 0, "gr&one": 1850, "Lu+Di": 0, Notes: "Fresh Produce" },
        { Date: "2026-08-18", Category: "Food & Dining", exp: 920, phone: 0, google: 0, "gr&one": 0, "Lu+Di": 920, Notes: "Dinner with friends" },
        { Date: "2026-08-20", Category: "Utility", exp: 1750, phone: 650, google: 1100, "gr&one": 0, "Lu+Di": 0, Notes: "Internet & Cloud" },
        { Date: "2026-08-22", Category: "Groceries", exp: 1200, phone: 0, google: 0, "gr&one": 1200, "Lu+Di": 0, Notes: "Weekly provisions" }
      ],
      "July 2026": [
        { Date: "2026-07-03", Category: "Groceries", exp: 2100, phone: 0, google: 0, "gr&one": 2100, "Lu+Di": 0, Notes: "Monthly staples" },
        { Date: "2026-07-10", Category: "Utility", exp: 1500, phone: 499, google: 150, "gr&one": 0, "Lu+Di": 851, Notes: "Bills" },
        { Date: "2026-07-15", Category: "Food & Dining", exp: 3200, phone: 0, google: 0, "gr&one": 0, "Lu+Di": 3200, Notes: "Family celebration" },
        { Date: "2026-07-22", Category: "Electronics", exp: 1800, phone: 0, google: 1800, "gr&one": 0, "Lu+Di": 0, Notes: "Google Nest" }
      ]
    }
  },
  {
    name: "General Household & Personal Finance",
    description: "Standard multi-category expense spreadsheet",
    sheets: {
      "2026 Expenses": [
        { Date: "2026-01-05", Category: "Rent & Housing", Amount: 15000, PaymentMode: "UPI", Remarks: "Monthly Rent" },
        { Date: "2026-01-12", Category: "Food & Dining", Amount: 2450, PaymentMode: "Card", Remarks: "Groceries" },
        { Date: "2026-02-02", Category: "Rent & Housing", Amount: 15000, PaymentMode: "UPI", Remarks: "Monthly Rent" },
        { Date: "2026-02-14", Category: "Entertainment", Amount: 1800, PaymentMode: "Card", Remarks: "Movie & Dinner" },
        { Date: "2026-03-01", Category: "Rent & Housing", Amount: 15000, PaymentMode: "UPI", Remarks: "Monthly Rent" },
        { Date: "2026-03-18", Category: "Travel & Fuel", Amount: 3500, PaymentMode: "Cash", Remarks: "Weekend Trip" },
        { Date: "2026-04-04", Category: "Rent & Housing", Amount: 15000, PaymentMode: "UPI", Remarks: "Monthly Rent" },
        { Date: "2026-04-19", Category: "Healthcare", Amount: 2200, PaymentMode: "Card", Remarks: "Pharmacy" }
      ]
    }
  }
];
