import Image from "next/image";
import Link from "next/link";
import React from "react";

const FoodDetails = ({ food }) => {
  const {image_link} = food
  console.log(image_link);
  return (
    <div>
      <div className="card bg-base-100 h-full shadow-sm">
        <figure>
          <Image height={200} width={200} src={image_link} alt="food"></Image>
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {food.dish_name}
            <div className="badge badge-secondary">NEW</div>
          </h2>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="card-actions justify-end">
            <div className="badge badge-outline">add to card</div>
            <Link href={`/foods/${food.id}`}><button className="badge badge-outline cursor-pointer">show details</button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
