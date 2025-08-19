import React from 'react';
import './Menu.css';

interface CakeItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

const Menu: React.FC = () => {
  const cakeItems: CakeItem[] = [
    {
      id: 1,
      name: "Strawberry Dream Cake",
      description: "Fluffy vanilla sponge with fresh strawberries and cream",
      price: "₹899",
      category: "Fruit Cakes",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 2,
      name: "Chocolate Fudge Delight",
      description: "Rich chocolate cake with fudge frosting and chocolate chips",
      price: "₹999",
      category: "Chocolate Cakes",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 3,
      name: "Red Velvet Romance",
      description: "Classic red velvet with cream cheese frosting",
      price: "₹1099",
      category: "Specialty Cakes",
      image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 4,
      name: "Vanilla Bean Bliss",
      description: "Pure vanilla cake with buttercream and vanilla bean specks",
      price: "₹799",
      category: "Classic Cakes",
      image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 5,
      name: "Lemon Zest Surprise",
      description: "Tangy lemon cake with lemon curd and meringue",
      price: "₹849",
      category: "Fruit Cakes",
      image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 6,
      name: "Black Forest Special",
      description: "Chocolate cake with cherries, whipped cream, and chocolate shavings",
      price: "₹1199",
      category: "Specialty Cakes",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 7,
      name: "Carrot Walnut Cake",
      description: "Moist carrot cake with walnuts and cream cheese frosting",
      price: "₹949",
      category: "Healthy Options",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 8,
      name: "Butterscotch Crunch",
      description: "Butterscotch flavored cake with crunchy toffee bits",
      price: "₹899",
      category: "Classic Cakes",
      image: "https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=400&h=300&fit=crop&crop=center"
    }
  ];

  const categories = [...new Set(cakeItems.map(item => item.category))];

  return (
    <section className="menu">
      <div className="container">
        <div className="menu-header">
          <h2 className="menu-title">Our Sweet Menu</h2>
          <p className="menu-subtitle">Freshly baked with love, just for you</p>
        </div>
        
        <div className="menu-content">
          {categories.map((category, index) => (
            <div key={index} className="menu-category">
              <h3 className="category-title">{category}</h3>
              <div className="cake-grid">
                {cakeItems
                  .filter(item => item.category === category)
                  .map(item => (
                    <div key={item.id} className="cake-card">
                      <div className="cake-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="cake-info">
                        <h4 className="cake-name">{item.name}</h4>
                        <p className="cake-description">{item.description}</p>
                        <div className="cake-price">{item.price}</div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;