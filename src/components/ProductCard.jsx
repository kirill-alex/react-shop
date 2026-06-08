import "./productCard.css";

export default function ProductCard({ data }) {
  return (
    <div className="productCard">
      <div className="titleContainer">
        <p>{data.title}</p>
      </div>
      <div className="imgContainer">
        <img src={data.image} />
      </div>
      
      <p>{data.price} $</p>
      <p>{data.rating.rate}/5 ⭐</p>
    </div>
  );
}
