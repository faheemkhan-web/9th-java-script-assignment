

const company = {
  name: "Tech Solutions",
  employees: {
    emp1: { name: "Ali", role: "Developer", salary: 80000 },
    emp2: { name: "Sara", role: "Designer", salary: 70000 }
  }
};

console.log("Ali's Role:", company.employees.emp1.role);

console.log("Sara's Salary:", company.employees.emp2.salary);



const product = {
  id: 101,
  name: "Headphones",
  price: 3500
};


product.price = 4000;
console.log("Updated Product:", product);


const student = {
  name: "Ahmed",
  age: 20,
  subjects: ["Math", "Physics", "Computer"]
};


console.log("All Subjects:", student.subjects);


console.log("Second Subject:", student.subjects[1]);



const students = [
  { name: "Ayesha", marks: 85 },
  { name: "Bilal", marks: 78 },
  { name: "Hina", marks: 92 }
];

console.log("First Student Name:", students[0].name)

console.log("Last Student Marks:", students[students.length - 1].marks);




const user = {
  username: "user123",
  profile: {
    email: "user@mail.com",
    address: {
      city: "Karachi",
      zip: "75000"
    }
  }
};


console.log("User Email:", user.profile.email);


console.log("City:", user.profile.address.city);



const order = {
  orderId: 555,
  delivery: {
    status: "Pending",
    days: 5
  }
};

order.delivery.status = "Delivered";


console.log("Updated Order:", order);


const cart = {
  items: [
    { name: "Shirt", price: 2000 },
    { name: "Shoes", price: 5000 }
  ]
};


console.log("Shoes Price:", cart.items[1].price);

cart.items[0].price = 2200;


console.log("Updated Cart Items:", cart.items);



const mobile = {
  brand: "Samsung",
  model: "S21"
};


mobile.price = 180000;


console.log("Mobile Object:", mobile);



const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022
};


for (let key in car) {
  console.log(key + ":", car[key]);
}



const menuItem = {
  name: "Burger",
  price: 450,
  available: true
};


console.log("Item Name:", menuItem.name);
console.log("Item Price:", menuItem.price);


menuItem.available = false;


console.log("Updated Menu Item:", menuItem);
