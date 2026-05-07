import "./App.css";
const food = ({ name, category, price, quantity, city }) => {
  return (
    <div className="style">
      <div>
        <h1> Dish Name : {name}</h1>
        <h2> Category : {category} </h2>
        <h2> Price : {price}</h2>
        <h2> Quantity : {quantity}</h2>
        <h2> City : {city}</h2>
      </div>
    </div>
  );
};

export default food;
