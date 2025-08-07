import React, { createContext, useContext, useState } from "react";

const MenuContext = createContext();

export const useMenu = () => useContext(MenuContext);

export const MenuProvider = ({ children }) => {
  const [menus, setMenus] = useState([
    
  {
    "id": 1,
    "name": "Green Tunics Style 1",
    "gender": "Unisex",
    "color": "Green",
    "launched_date": "2025-06-07",
    "size": [
      "XXL",
      "M"
    ],
    "mrp": 3700,
    "offer": 35,
    "stock": 35,
    "offer_price": 2405.0,
    "saved_amount": 1295.0,
    "rating": 3.6,
    "category": "TopWear",
    "subcategory": "Tunics",
    "images": [
      "/Images/1.jpg",
      "/Images/1.jpg",
      "/Images/1.jpg",
      "/Images/1.jpg",
      "/Images/1.jpg"
    ],
    "description": {
      "about": "A stylish tunics with color Green.",
      "product_details": {
        "Fabric": "Silk",
        "Color": "Green",
        "Style": "Tunics"
      },
      "size_fit": {
        "Fit": "Slim Fit",
        "Model Height": "5'8\"",
        "Model is Wearing": "Size XXL"
      },
      "wash_care": [
        "Machine wash cold",
        "Do not bleach",
        "Dry in shade",
        "Warm iron"
      ],
      "shipping_exchange": {
        "Dispatch": "Within 1-3 days",
        "Delivery (India)": "2-6 business days",
        "Exchange Policy": "Exchange within 7 days of delivery."
      },
      "manufacturer_info": {
        "Name": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN"
      },
      "customer_support": {
        "Company": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN",
        "Phone": "+91-9944842672",
        "Email": "care@hayclothing.in"
      },
      "note": "Actual color may slightly vary due to photographic lighting."
    },
    "reviews": []
  },
  {
    "id": 2,
    "name": "Grey Jeggins Style 2",
    "gender": "Unisex",
    "color": "Grey",
    "launched_date": "2025-07-12",
    "size": [
      "M",
      "S"
    ],
    "mrp": 4500,
    "offer": 15,
    "stock": 47,
    "offer_price": 3825.0,
    "saved_amount": 675.0,
    "rating": 4.4,
    "category": "BottomWear",
    "subcategory": "Jeggins",
    "images": [
      "/Images/2.jpg",
      "/Images/2.jpg",
      "/Images/2.jpg",
      "/Images/2.jpg",
      "/Images/2.jpg"
    ],
    "description": {
      "about": "A stylish jeggins with color Grey.",
      "product_details": {
        "Fabric": "Polyester",
        "Color": "Grey",
        "Style": "Jeggins"
      },
      "size_fit": {
        "Fit": "Regular Fit",
        "Model Height": "5'8\"",
        "Model is Wearing": "Size S"
      },
      "wash_care": [
        "Machine wash cold",
        "Do not bleach",
        "Dry in shade",
        "Warm iron"
      ],
      "shipping_exchange": {
        "Dispatch": "Within 1-3 days",
        "Delivery (India)": "2-6 business days",
        "Exchange Policy": "Exchange within 7 days of delivery."
      },
      "manufacturer_info": {
        "Name": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN"
      },
      "customer_support": {
        "Company": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN",
        "Phone": "+91-9944842672",
        "Email": "care@hayclothing.in"
      },
      "note": "Actual color may slightly vary due to photographic lighting."
    },
    "reviews": []
  },
  {
    "id": 3,
    "name": "Grey Jumpsuits Style 3",
    "gender": "Unisex",
    "color": "Grey",
    "launched_date": "2025-07-21",
    "size": [
      "S",
      "XXL"
    ],
    "mrp": 3300,
    "offer": 25,
    "stock": 2,
    "offer_price": 2475.0,
    "saved_amount": 825.0,
    "rating": 4.9,
    "category": "NightWear",
    "subcategory": "Jumpsuits",
    "images": [
      "/Images/4.jpg",
      "/Images/4.jpg",
      "/Images/4.jpg",
      "/Images/4.jpg",
      "/Images/4.jpg"
    ],
    "description": {
      "about": "A stylish jumpsuits with color Grey.",
      "product_details": {
        "Fabric": "Viscose Blend",
        "Color": "Grey",
        "Style": "Jumpsuits"
      },
      "size_fit": {
        "Fit": "Regular Fit",
        "Model Height": "5'8\"",
        "Model is Wearing": "Size S"
      },
      "wash_care": [
        "Machine wash cold",
        "Do not bleach",
        "Dry in shade",
        "Warm iron"
      ],
      "shipping_exchange": {
        "Dispatch": "Within 1-3 days",
        "Delivery (India)": "2-6 business days",
        "Exchange Policy": "Exchange within 7 days of delivery."
      },
      "manufacturer_info": {
        "Name": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN"
      },
      "customer_support": {
        "Company": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN",
        "Phone": "+91-9944842672",
        "Email": "care@hayclothing.in"
      },
      "note": "Actual color may slightly vary due to photographic lighting."
    },
    "reviews": []
  },
  {
    "id": 4,
    "name": "Blue Joggers Style 4",
    "gender": "Women",
    "color": "Blue",
    "launched_date": "2025-06-12",
    "size": [
      "S",
      "XXL",
      "M",
      "L",
      "XL"
    ],
    "mrp": 800,
    "offer": 20,
    "stock": 25,
    "offer_price": 640.0,
    "saved_amount": 160.0,
    "rating": 4.0,
    "category": "Sports",
    "subcategory": "Joggers",
    "images": [
      "/Images/6.jpg",
      "/Images/6.jpg",
      "/Images/6.jpg",
      "/Images/6.jpg",
      "/Images/6.jpg"
    ],
    "description": {
      "about": "A stylish joggers with color Blue.",
      "product_details": {
        "Fabric": "Silk",
        "Color": "Blue",
        "Style": "Joggers"
      },
      "size_fit": {
        "Fit": "Relaxed Fit",
        "Model Height": "5'8\"",
        "Model is Wearing": "Size XL"
      },
      "wash_care": [
        "Machine wash cold",
        "Do not bleach",
        "Dry in shade",
        "Warm iron"
      ],
      "shipping_exchange": {
        "Dispatch": "Within 1-3 days",
        "Delivery (India)": "2-6 business days",
        "Exchange Policy": "Exchange within 7 days of delivery."
      },
      "manufacturer_info": {
        "Name": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN"
      },
      "customer_support": {
        "Company": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN",
        "Phone": "+91-9944842672",
        "Email": "care@hayclothing.in"
      },
      "note": "Actual color may slightly vary due to photographic lighting."
    },
    "reviews": []
  },
  {
    "id": 5,
    "name": "Black Plazos Style 5",
    "gender": "Men",
    "color": "Black",
    "launched_date": "2025-07-24",
    "size": [
      "L",
      "XL"
    ],
    "mrp": 4200,
    "offer": 20,
    "stock": 0,
    "offer_price": 3360.0,
    "saved_amount": 840.0,
    "rating": 4.1,
    "category": "IndianWear",
    "subcategory": "Plazos",
    "images": [
      "/Images/6.jpg",
      "/Images/6.jpg",
      "/Images/6.jpg",
      "/Images/6.jpg",
      "/Images/6.jpg"
    ],
    "description": {
      "about": "A stylish plazos with color Black.",
      "product_details": {
        "Fabric": "Silk",
        "Color": "Black",
        "Style": "Plazos"
      },
      "size_fit": {
        "Fit": "Regular Fit",
        "Model Height": "5'8\"",
        "Model is Wearing": "Size L"
      },
      "wash_care": [
        "Machine wash cold",
        "Do not bleach",
        "Dry in shade",
        "Warm iron"
      ],
      "shipping_exchange": {
        "Dispatch": "Within 1-3 days",
        "Delivery (India)": "2-6 business days",
        "Exchange Policy": "Exchange within 7 days of delivery."
      },
      "manufacturer_info": {
        "Name": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN"
      },
      "customer_support": {
        "Company": "Label clothing private limited",
        "Address": "145, Park road, Erode-638003, TN",
        "Phone": "+91-9944842672",
        "Email": "care@hayclothing.in"
      },
      "note": "Actual color may slightly vary due to photographic lighting."
    },
    "reviews": []
  },
]);

  const updateMenu = (updatedItem) => {
    setMenus((prev) =>
      prev.map((menu) => (menu.id === updatedItem.id ? updatedItem : menu))
    );
  };

  const getMenuById = (id) => menus.find((m) => m.id === id);

  return (
    <MenuContext.Provider value={{ menus, setMenus, updateMenu, getMenuById }}>
      {children}
    </MenuContext.Provider>
  );
};
