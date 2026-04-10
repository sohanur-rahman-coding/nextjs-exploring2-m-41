import Image from 'next/image';
import React from 'react';

const EveryDetailsOfFood = async({params}) => {
    const {foodId} =  await params;
    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`)
    const data = await res.json()
    const details = data.data;
    const {image_link, dish_name, category,cooking_steps, price,rating,main_ingredients,alternative_names} = details
    return (
        <div>
            <div className='space-y-6 my-8'>
                <Image 
                src={image_link}
                width={300}
                height={300}
                alt='foods'
                >

                </Image>
                <h2>Dish Name : {dish_name}</h2>
                <p>Category : {category} </p>
                 <h1 className='text-4xl'>Alternative name ....</h1>
                <ul className='list-disc'>
                    {
                        alternative_names.map((names,index) => <li key={index}>{names}</li>)
                    }
                </ul>
                <h1 className='text-4xl'>cooking steps ....</h1>
                <ul className='list-disc'>
                    {
                        cooking_steps.map((steps,index) => <li key={index}>{steps}</li>)
                    }
                </ul>
                 <h1 className='text-4xl'>main ingredients ....</h1>
                <ul className='list-disc'>
                    {
                        main_ingredients.map((ingredients,index) => <li key={index}>{ingredients}</li>)
                    }
                </ul>
                <div className='space-x-6'>
                    <button>rating : {rating}</button>
                    <button className='btn btn-primary'>price : {price} BDT</button>
                </div>

            </div>
        </div>
    );
};

export default EveryDetailsOfFood;