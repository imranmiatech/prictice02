const practiceApiData = [
  {
    "id": 1,
    "name": "Apple iPhone 14",
    "category": "Electronics",
    "price": 799.99,
    "rating": 4.5
  },
  {
    "id": 2,
    "name": "Samsung Galaxy S21",
    "category": "Electronics",
    "price": 749.99,
    "rating": 4.4
  },
  {
    "id": 3,
    "name": "Sony WH-1000XM4",
    "category": "Headphones",
    "price": 349.99,
    "rating": 4.7
  },
  {
    "id": 4,
    "name": "Nike Air Zoom Pegasus",
    "category": "Footwear",
    "price": 119.99,
    "rating": 4.6
  },
  {
    "id": 5,
    "name": "Dell XPS 13 Laptop",
    "category": "Electronics",
    "price": 999.99,
    "rating": 4.8
  },
  {
    "id": 6,
    "name": "Philips Sonicare",
    "category": "Personal Care",
    "price": 129.99,
    "rating": 4.5
  },
  {
    "id": 7,
    "name": "Samsung 55\" TV",
    "category": "Electronics",
    "price": 499.99,
    "rating": 4.3
  },
  {
    "id": 8,
    "name": "Logitech MX Master 3",
    "category": "Accessories",
    "price": 99.99,
    "rating": 4.6
  },
  {
    "id": 9,
    "name": "Sony PlayStation 5",
    "category": "Gaming",
    "price": 499.99,
    "rating": 4.9
  },
  {
    "id": 10,
    "name": "The Alchemist",
    "category": "Books",
    "price": 14.99,
    "rating": 4.7
  }
]

const  toElectronics = practiceApiData.filter((item) => item.category === "Electronics")
                                       .sort((a, b) => b.rating - a.rating)
                                       .slice(0, 2)
                                       .map((item) =>{
                                        return{
                                            name: item.name,
                                        }
                                       })
console.log(toElectronics);