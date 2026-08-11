import React from 'react';
import './Menu.css';

const menuData = [
  {
    category: "Something Warm",
    items: [
      { name: "Creamy Tomato Soup", price: "₹180", annotation: "best on rainy evenings" },
      { name: "Garlic Butter Toast", price: "₹140" },
      { name: "Homemade Mac & Cheese", price: "₹260", annotation: "very comforting" }
    ]
  },
  {
    category: "Something Cozy",
    items: [
      { name: "Creamy Mushroom Pasta", price: "₹320", annotation: "our current favourite" },
      { name: "Herb & Cheese Toastie", price: "₹240" },
      { name: "Sunday Tomato Rice", price: "₹220" }
    ]
  },
  {
    category: "Something Sweet",
    items: [
      { name: "Cinnamon Apple Cake", price: "₹180" },
      { name: "Warm Chocolate Pudding", price: "₹190" },
      { name: "Grandma's Lemon Cake", price: "₹170", annotation: "made slowly" }
    ]
  },
  {
    category: "Something to Sip",
    items: [
      { name: "Homemade Lemonade", price: "₹120" },
      { name: "Hot Chocolate", price: "₹160" },
      { name: "Cinnamon Coffee", price: "₹150" }
    ]
  }
];

const Menu = () => {
  return (
    <section id="menu" className="menu-section">
      <div className="menu-header">
        <h2 className="menu-title">Today's little menu</h2>
        <div className="menu-divider"></div>
      </div>
      
      <div className="menu-grid">
        {menuData.map((section, idx) => (
          <div key={idx} className="menu-category-card">
            <h3 className="category-title">{section.category}</h3>
            <ul className="menu-items">
              {section.items.map((item, itemIdx) => (
                <li key={itemIdx} className="menu-item">
                  <div className="item-row">
                    <span className="item-name">{item.name}</span>
                    <span className="item-dots"></span>
                    <span className="item-price">{item.price}</span>
                  </div>
                  {item.annotation && (
                    <span className="item-annotation handwritten">{item.annotation}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
